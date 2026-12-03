import crypto from "crypto";
import { FieldValue } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";
import { sendTransactionalEmail } from "@/lib/email/resend";
import { getAdminDb } from "@/lib/firebase/admin";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import { CURRENT_POLICY_VERSION, rsvpSchema } from "@/lib/validations/forms";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(`rsvp:${ip}`, 6, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many RSVP attempts. Please wait a few minutes." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }

  const parsed = rsvpSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid form data" },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const turnstile = await verifyTurnstileToken(data.turnstileToken, ip);
  if (!turnstile.success) {
    return NextResponse.json({ error: turnstile.error }, { status: 400 });
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json(
      {
        error:
          "RSVP backend is awaiting Firebase Admin configuration (.env.local).",
      },
      { status: 503 }
    );
  }

  const emailHash = crypto
    .createHash("sha256")
    .update(data.email)
    .digest("hex")
    .slice(0, 24);
  const rsvpId = `${data.eventId}_${emailHash}`;
  const eventRef = db.collection("events").doc(data.eventId);
  const rsvpRef = db.collection("rsvps").doc(rsvpId);

  try {
    const outcome = await db.runTransaction(async (tx) => {
      const eventSnap = await tx.get(eventRef);
      if (!eventSnap.exists) {
        return { error: "Experience not found", status: 404 as const };
      }

      const eventData = eventSnap.data()!;
      if (
        eventData.publicationStatus !== "published" ||
        eventData.bookingStatus !== "rsvp_open"
      ) {
        return {
          error: "RSVPs are currently closed for this experience",
          status: 409 as const,
        };
      }

      const existingRsvp = await tx.get(rsvpRef);
      if (existingRsvp.exists) {
        return {
          alreadyRegistered: true,
          rsvpCode: existingRsvp.data()!.rsvpCode as string,
          eventTitle: eventData.title as string,
        };
      }

      const capacity = Number(eventData.rsvpCapacity || 0);
      const currentCount = Number(eventData.rsvpCount || 0);
      if (capacity > 0 && currentCount + data.guestCount > capacity) {
        return { error: "This experience is currently full", status: 409 as const };
      }

      const rsvpCode = `RSVP-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
      tx.set(rsvpRef, {
        eventId: data.eventId,
        rsvpCode,
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        guestCount: data.guestCount,
        status: "confirmed",
        emailMarketingConsent: data.emailMarketingConsent,
        whatsappMarketingConsent: data.whatsappMarketingConsent,
        consentTimestamp: FieldValue.serverTimestamp(),
        policyVersion: CURRENT_POLICY_VERSION,
        createdAt: FieldValue.serverTimestamp(),
      });

      const nextCount = currentCount + data.guestCount;
      tx.update(eventRef, {
        rsvpCount: nextCount,
        ...(capacity > 0 && nextCount >= capacity
          ? { bookingStatus: "sold_out" }
          : {}),
        updatedAt: FieldValue.serverTimestamp(),
      });

      return {
        alreadyRegistered: false,
        rsvpCode,
        eventTitle: eventData.title as string,
      };
    });

    if ("error" in outcome) {
      return NextResponse.json(
        { error: outcome.error },
        { status: outcome.status }
      );
    }

    await sendTransactionalEmail({
      to: data.email,
      subject: `You're on the list — ${outcome.eventTitle}`,
      heading: outcome.alreadyRegistered
        ? "Your RSVP is already confirmed"
        : "You're in the mix!",
      bodyHtml: `<p>Hi ${data.name},</p>
        <p>Your RSVP for <strong>${outcome.eventTitle}</strong> is confirmed.</p>
        <p style="padding:12px 16px;background:#f7f4ee;border-left:3px solid #F15B36;font-family:monospace;">
          RSVP CODE: <strong>${outcome.rsvpCode}</strong>
        </p>
        <p>See you on the floor — Play it. Sing it. Feel it.</p>`,
    }).catch((err) => console.error("Resend RSVP email error:", err));

    return NextResponse.json({
      success: true,
      alreadyRegistered: outcome.alreadyRegistered,
      rsvpCode: outcome.rsvpCode,
    });
  } catch (err) {
    console.error("RSVP transaction error:", err);
    return NextResponse.json(
      { error: "Could not complete RSVP. Please try again." },
      { status: 500 }
    );
  }
}
