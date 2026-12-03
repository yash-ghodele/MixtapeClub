import { FieldValue } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";
import { sendTransactionalEmail } from "@/lib/email/resend";
import { getAdminDb } from "@/lib/firebase/admin";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import {
  artistApplicationSchema,
  CURRENT_POLICY_VERSION,
} from "@/lib/validations/forms";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(`artist-app:${ip}`, 5, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }

  const parsed = artistApplicationSchema.safeParse(body);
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
          "Applications backend is awaiting Firebase Admin configuration (.env.local).",
      },
      { status: 503 }
    );
  }

  const docRef = await db.collection("applications").add({
    artistName: data.artistName,
    contactName: data.contactName,
    email: data.email,
    phone: data.phone,
    city: data.city,
    genres: data.genres,
    bio: data.bio,
    performanceLinks: data.performanceLinks,
    pastExperience: data.pastExperience,
    mediaUsageConsent: data.mediaUsageConsent,
    emailMarketingConsent: data.emailMarketingConsent,
    whatsappMarketingConsent: data.whatsappMarketingConsent,
    consentTimestamp: FieldValue.serverTimestamp(),
    policyVersion: CURRENT_POLICY_VERSION,
    status: "pending",
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });

  await sendTransactionalEmail({
    to: data.email,
    subject: "Artist Submission Received — MIXTAPE CLUB®",
    heading: "We got your music",
    bodyHtml: `<p>Hey ${data.artistName},</p>
      <p>Thanks for submitting to perform with <strong>MIXTAPE CLUB®</strong>. Our curatorial team reviews every demo and live link personally and will reach out if there's a fit for an upcoming session.</p>
      <p style="font-size:12px;color:#777;">Reference ID: ${docRef.id}</p>`,
  }).catch((err) => console.error("Resend artist app email error:", err));

  return NextResponse.json({
    success: true,
    applicationId: docRef.id,
    message: "Application submitted. Check your email for confirmation.",
  });
}
