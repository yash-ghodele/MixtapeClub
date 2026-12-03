import {
  firestoreGetDoc,
  firestorePatchDoc,
  isFirebaseRestConfigured,
  isValidEmail,
  jsonResponse,
  sha256Hex,
  type PagesContext,
} from "../../_lib/firebase-rest";

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: "Invalid request payload" }, 400);
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!isValidEmail(email)) return jsonResponse({ error: "Valid email is required" }, 400);

  if (!isFirebaseRestConfigured(env)) {
    return jsonResponse(
      {
        error: "Preferences backend is not configured yet on Cloudflare Pages.",
        code: "BACKEND_UNCONFIGURED",
      },
      503
    );
  }

  const optOutEmail = body.optOutEmail !== false;
  const optOutWhatsapp = body.optOutWhatsapp !== false;
  const memberId = await sha256Hex(email, 28);
  const existing = await firestoreGetDoc(env, "members", memberId);

  if (existing.exists) {
    await firestorePatchDoc(env, "members", memberId, {
      ...(optOutEmail ? { emailMarketingConsent: false } : {}),
      ...(optOutWhatsapp ? { whatsappMarketingConsent: false } : {}),
      unsubscribedAt: new Date(),
      status: optOutEmail && optOutWhatsapp ? "unsubscribed" : "active",
    });
  }

  return jsonResponse({
    success: true,
    message:
      "If that email is on our list, your communication preferences have been updated.",
  });
}
