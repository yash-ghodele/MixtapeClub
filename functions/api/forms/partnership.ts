import {
  CURRENT_POLICY_VERSION,
  firestoreAddDoc,
  isFirebaseRestConfigured,
  isValidEmail,
  jsonResponse,
  sendResendEmail,
  verifyTurnstile,
  type PagesContext,
} from "../../_lib/firebase-rest";

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: "Invalid request payload" }, 400);
  }

  const type = typeof body.type === "string" ? body.type : "general";
  const contactName = typeof body.contactName === "string" ? body.contactName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (contactName.length < 2 || !isValidEmail(email) || message.length < 15) {
    return jsonResponse(
      { error: "Contact name, valid email, and enquiry details are required" },
      400
    );
  }
  if (body.privacyAccepted !== true) {
    return jsonResponse({ error: "Please accept the Privacy Policy and Terms" }, 400);
  }

  const turnstile = await verifyTurnstile(
    body.turnstileToken,
    env,
    request.headers.get("CF-Connecting-IP")
  );
  if (!turnstile.success) return jsonResponse({ error: turnstile.error }, 400);

  if (!isFirebaseRestConfigured(env)) {
    return jsonResponse(
      {
        error: "Partnerships backend is not configured yet on Cloudflare Pages.",
        code: "BACKEND_UNCONFIGURED",
      },
      503
    );
  }

  const now = new Date();
  const enquiryId = await firestoreAddDoc(env, "partnerships", {
    type,
    organizationName:
      typeof body.organizationName === "string" ? body.organizationName.trim() || null : null,
    contactName,
    email,
    phone: typeof body.phone === "string" ? body.phone.trim() || null : null,
    budgetOrScale:
      typeof body.budgetOrScale === "string" ? body.budgetOrScale.trim() || null : null,
    message,
    privacyAccepted: true,
    consentTimestamp: now,
    policyVersion: env.POLICY_VERSION || CURRENT_POLICY_VERSION,
    status: "new",
    createdAt: now,
  });

  await sendResendEmail(env, {
    to: email,
    subject: "Enquiry Received — MIXTAPE CLUB®",
    heading: "Thanks for reaching out",
    bodyHtml: `<p>Hi ${contactName},</p>
      <p>We received your <strong>${type.replace("_", " ")}</strong> enquiry and will respond shortly.</p>
      <p style="font-size:12px;color:#777;">Reference ID: ${enquiryId}</p>`,
  }).catch(() => undefined);

  return jsonResponse({
    success: true,
    enquiryId,
    message: "Enquiry received. We'll get back to you soon.",
  });
}
