import { FieldValue } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";
import { sendTransactionalEmail } from "@/lib/email/resend";
import { getAdminDb } from "@/lib/firebase/admin";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import {
  CURRENT_POLICY_VERSION,
  partnershipSchema,
} from "@/lib/validations/forms";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(`partnership:${ip}`, 5, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many enquiries. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }

  const parsed = partnershipSchema.safeParse(body);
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
          "Partnerships backend is awaiting Firebase Admin configuration (.env.local).",
      },
      { status: 503 }
    );
  }

  const docRef = await db.collection("partnerships").add({
    type: data.type,
    organizationName: data.organizationName || null,
    contactName: data.contactName,
    email: data.email,
    phone: data.phone || null,
    budgetOrScale: data.budgetOrScale || null,
    message: data.message,
    privacyAccepted: data.privacyAccepted,
    consentTimestamp: FieldValue.serverTimestamp(),
    policyVersion: CURRENT_POLICY_VERSION,
    status: "new",
    createdAt: FieldValue.serverTimestamp(),
  });

  await sendTransactionalEmail({
    to: data.email,
    subject: "Enquiry Received — MIXTAPE CLUB®",
    heading: "Thanks for reaching out",
    bodyHtml: `<p>Hi ${data.contactName},</p>
      <p>We received your <strong>${data.type.replace("_", " ")}</strong> enquiry and will respond shortly.</p>
      <p style="font-size:12px;color:#777;">Reference ID: ${docRef.id}</p>`,
  }).catch((err) => console.error("Resend partnership email error:", err));

  return NextResponse.json({
    success: true,
    enquiryId: docRef.id,
    message: "Enquiry received. We'll get back to you soon.",
  });
}
