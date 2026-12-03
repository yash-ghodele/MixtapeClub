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

  const artistName = typeof body.artistName === "string" ? body.artistName.trim() : "";
  const contactName = typeof body.contactName === "string" ? body.contactName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const city =
    typeof body.city === "string" && body.city.trim()
      ? body.city.trim()
      : "Chhatrapati Sambhajinagar";
  const genres = Array.isArray(body.genres)
    ? body.genres.filter((g): g is string => typeof g === "string")
    : [];
  const bio = typeof body.bio === "string" ? body.bio.trim() : "";
  const links = Array.isArray(body.performanceLinks)
    ? body.performanceLinks.filter((u): u is string => typeof u === "string")
    : [];
  const pastExperience =
    typeof body.pastExperience === "string" ? body.pastExperience.trim() : "";

  if (artistName.length < 2 || contactName.length < 2 || !isValidEmail(email)) {
    return jsonResponse(
      { error: "Artist name, contact name, and valid email are required" },
      400
    );
  }
  if (bio.length < 20 || links.length === 0) {
    return jsonResponse(
      { error: "Please include at least one performance link and a short bio" },
      400
    );
  }
  if (body.privacyAccepted !== true || body.mediaUsageConsent !== true) {
    return jsonResponse(
      { error: "Please accept the Privacy Policy and Media Review permissions" },
      400
    );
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
        error: "Applications backend is not configured yet on Cloudflare Pages.",
        code: "BACKEND_UNCONFIGURED",
      },
      503
    );
  }

  const now = new Date();
  const applicationId = await firestoreAddDoc(env, "applications", {
    artistName,
    contactName,
    email,
    phone,
    city,
    genres,
    bio,
    performanceLinks: links,
    pastExperience,
    mediaUsageConsent: true,
    emailMarketingConsent: Boolean(body.emailMarketingConsent),
    whatsappMarketingConsent: Boolean(body.whatsappMarketingConsent),
    consentTimestamp: now,
    policyVersion: env.POLICY_VERSION || CURRENT_POLICY_VERSION,
    status: "pending",
    createdAt: now,
    updatedAt: now,
  });

  await sendResendEmail(env, {
    to: email,
    subject: "Artist Submission Received — MIXTAPE CLUB®",
    heading: "We got your music",
    bodyHtml: `<p>Hey ${artistName},</p>
      <p>Thanks for submitting to perform with <strong>MIXTAPE CLUB®</strong>. Our curatorial team reviews every demo and live link personally.</p>
      <p style="font-size:12px;color:#777;">Reference ID: ${applicationId}</p>`,
  }).catch(() => undefined);

  return jsonResponse({
    success: true,
    applicationId,
    message: "Application submitted. Check your email for confirmation.",
  });
}
