import {
  CURRENT_POLICY_VERSION,
  firestoreGetDoc,
  firestorePatchDoc,
  firestoreSetDoc,
  isFirebaseRestConfigured,
  isValidEmail,
  jsonResponse,
  randomHex,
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

  const eventId = typeof body.eventId === "string" ? body.eventId.trim() : "";
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const guestCount = Math.min(2, Math.max(1, Number(body.guestCount || 1)));

  if (!eventId || name.length < 2 || !isValidEmail(email)) {
    return jsonResponse({ error: "Valid name, email, and event are required" }, 400);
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
        error: "RSVP backend is not configured yet on Cloudflare Pages.",
        code: "BACKEND_UNCONFIGURED",
      },
      503
    );
  }

  const eventSnap = await firestoreGetDoc(env, "events", eventId);
  if (!eventSnap.exists || !eventSnap.data) {
    return jsonResponse({ error: "Experience not found" }, 404);
  }
  if (
    eventSnap.data.publicationStatus !== "published" ||
    eventSnap.data.bookingStatus !== "rsvp_open"
  ) {
    return jsonResponse({ error: "RSVPs are currently closed for this experience" }, 409);
  }

  const emailHash = await sha256Hex(email, 24);
  const rsvpId = `${eventId}_${emailHash}`;
  const existingRsvp = await firestoreGetDoc(env, "rsvps", rsvpId);
  const eventTitle = String(eventSnap.data.title || "MIXTAPE CLUB® Session");

  if (existingRsvp.exists && existingRsvp.data?.rsvpCode) {
    return jsonResponse({
      success: true,
      alreadyRegistered: true,
      rsvpCode: existingRsvp.data.rsvpCode,
    });
  }

  const capacity = Number(eventSnap.data.rsvpCapacity || 0);
  const currentCount = Number(eventSnap.data.rsvpCount || 0);
  if (capacity > 0 && currentCount + guestCount > capacity) {
    return jsonResponse({ error: "This experience is currently full" }, 409);
  }

  const rsvpCode = `RSVP-${randomHex(4)}`;
  const now = new Date();

  await firestoreSetDoc(env, "rsvps", rsvpId, {
    eventId,
    rsvpCode,
    name,
    email,
    phone: phone || null,
    guestCount,
    emailMarketingConsent: Boolean(body.emailMarketingConsent),
    whatsappMarketingConsent: Boolean(body.whatsappMarketingConsent),
    consentTimestamp: now,
    policyVersion: env.POLICY_VERSION || CURRENT_POLICY_VERSION,
    status: "confirmed",
    createdAt: now,
  });

  await firestorePatchDoc(env, "events", eventId, {
    rsvpCount: currentCount + guestCount,
    updatedAt: now,
  });

  await sendResendEmail(env, {
    to: email,
    subject: `RSVP Confirmed: ${eventTitle} — MIXTAPE CLUB®`,
    heading: `You're on the list for ${eventTitle}`,
    bodyHtml: `<p>Hi ${name},</p>
      <p>Your free RSVP (${guestCount} ${guestCount > 1 ? "spots" : "spot"}) is confirmed.</p>
      <p><strong>RSVP Code:</strong> <span style="font-family:monospace;font-size:15px;color:#F15B36;">${rsvpCode}</span></p>`,
  }).catch(() => undefined);

  return jsonResponse({ success: true, rsvpCode });
}
