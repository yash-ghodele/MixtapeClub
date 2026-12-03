import {
  CURRENT_POLICY_VERSION,
  firestoreGetDoc,
  firestoreSetDoc,
  isFirebaseRestConfigured,
  isValidEmail,
  jsonResponse,
  sendResendEmail,
  sha256Hex,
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

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const city =
    typeof body.city === "string" && body.city.trim()
      ? body.city.trim()
      : "Chhatrapati Sambhajinagar";
  const genres = Array.isArray(body.genrePreferences)
    ? body.genrePreferences.filter((g): g is string => typeof g === "string")
    : [];
  const privacyAccepted = body.privacyAccepted === true;

  if (name.length < 2) return jsonResponse({ error: "Please enter your name" }, 400);
  if (!isValidEmail(email)) return jsonResponse({ error: "Valid email is required" }, 400);
  if (!privacyAccepted) {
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
        error: "Waitlist backend is not configured yet on Cloudflare Pages.",
        code: "BACKEND_UNCONFIGURED",
      },
      503
    );
  }

  const memberId = await sha256Hex(email, 28);
  const existing = await firestoreGetDoc(env, "members", memberId);
  const now = new Date();

  await firestoreSetDoc(env, "members", memberId, {
    name,
    email,
    phone: phone || null,
    city,
    genrePreferences: genres,
    emailMarketingConsent: Boolean(body.emailMarketingConsent),
    whatsappMarketingConsent: Boolean(body.whatsappMarketingConsent),
    consentTimestamp: now,
    policyVersion: env.POLICY_VERSION || CURRENT_POLICY_VERSION,
    source: "waitlist_form",
    status: "active",
    ...(existing.exists ? {} : { createdAt: now }),
  });

  await sendResendEmail(env, {
    to: email,
    subject: "Welcome to MIXTAPE CLUB® — You're in the mix",
    heading: "You're on the MIXTAPE CLUB® list",
    bodyHtml: `<p>Hi ${name},</p>
      <p>Thanks for joining the <strong>Stay in the Mix</strong> list. You'll hear first when our next acoustic night, open mic, or jam session drops in ${city}.</p>
      <p>Follow along on Instagram <a href="https://instagram.com/mixtapeclub.live" style="color:#F15B36;">@mixtapeclub.live</a>.</p>`,
  }).catch(() => undefined);

  return jsonResponse({
    success: true,
    message:
      "You're in the mix. Check your inbox for confirmation and upcoming session updates.",
  });
}
