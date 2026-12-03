import crypto from "crypto";
import { FieldValue } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { unsubscribeSchema } from "@/lib/validations/forms";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(`unsubscribe:${ip}`, 10, 10 * 60 * 1000);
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

  const parsed = unsubscribeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid email" },
      { status: 400 }
    );
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json(
      {
        error:
          "Preferences backend is awaiting Firebase Admin configuration (.env.local).",
      },
      { status: 503 }
    );
  }

  const { email, optOutEmail, optOutWhatsapp } = parsed.data;
  const memberId = crypto
    .createHash("sha256")
    .update(email)
    .digest("hex")
    .slice(0, 28);

  const memberRef = db.collection("members").doc(memberId);
  const snap = await memberRef.get();

  if (snap.exists) {
    await memberRef.update({
      ...(optOutEmail ? { emailMarketingConsent: false } : {}),
      ...(optOutWhatsapp ? { whatsappMarketingConsent: false } : {}),
      unsubscribedAt: FieldValue.serverTimestamp(),
      status: optOutEmail && optOutWhatsapp ? "unsubscribed" : "active",
    });
  }

  // Always return generic success to avoid email existence enumeration
  return NextResponse.json({
    success: true,
    message:
      "If that email is on our list, your communication preferences have been updated.",
  });
}
