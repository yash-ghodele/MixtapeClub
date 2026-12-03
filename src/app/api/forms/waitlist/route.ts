import crypto from "crypto";
import { FieldValue } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";
import { sendTransactionalEmail } from "@/lib/email/resend";
import { getAdminDb } from "@/lib/firebase/admin";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import { CURRENT_POLICY_VERSION, waitlistSchema } from "@/lib/validations/forms";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(`waitlist:${ip}`, 5, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }

  const parsed = waitlistSchema.safeParse(body);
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
          "Waitlist backend is awaiting Firebase Admin configuration (.env.local).",
      },
      { status: 503 }
    );
  }

  // Deterministic member ID from email hash prevents duplicates without exposing registration state.
  const memberId = crypto
    .createHash("sha256")
    .update(data.email)
    .digest("hex")
    .slice(0, 28);

  const memberRef = db.collection("members").doc(memberId);
  const existing = await memberRef.get();

  if (!existing.exists) {
    await memberRef.set({
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      city: data.city,
      genrePreferences: data.genrePreferences,
      emailMarketingConsent: data.emailMarketingConsent,
      whatsappMarketingConsent: data.whatsappMarketingConsent,
      consentTimestamp: FieldValue.serverTimestamp(),
      policyVersion: CURRENT_POLICY_VERSION,
      source: "waitlist_form",
      status: "active",
      createdAt: FieldValue.serverTimestamp(),
    });
  } else {
    await memberRef.update({
      emailMarketingConsent: data.emailMarketingConsent,
      whatsappMarketingConsent: data.whatsappMarketingConsent,
      consentTimestamp: FieldValue.serverTimestamp(),
      policyVersion: CURRENT_POLICY_VERSION,
      status: "active",
    });
  }

  await sendTransactionalEmail({
    to: data.email,
    subject: "Welcome to MIXTAPE CLUB® — You're in the mix",
    heading: "You're on the MIXTAPE CLUB® list",
    bodyHtml: `<p>Hi ${data.name},</p>
      <p>Thanks for joining the <strong>Stay in the Mix</strong> list. You'll be among the first to know when our next acoustic night, open mic, or jam session drops in ${data.city}.</p>
      <p>Follow along on Instagram <a href="https://instagram.com/mixtapeclub.live" style="color:#F15B36;">@mixtapeclub.live</a>.</p>`,
  }).catch((err) => console.error("Resend waitlist email error:", err));

  // Generic non-enumerable message regardless of prior registration
  return NextResponse.json({
    success: true,
    message:
      "You're in the mix. Check your inbox for confirmation and upcoming session updates.",
  });
}
