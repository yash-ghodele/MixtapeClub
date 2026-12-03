import {
  isFirebaseRestConfigured,
  jsonResponse,
  type PagesContext,
} from "../_lib/firebase-rest";

export async function onRequestGet({ env }: PagesContext): Promise<Response> {
  return jsonResponse({
    ok: true,
    service: "mixtape-club",
    hosting: "cloudflare-pages",
    firebaseConfigured: isFirebaseRestConfigured(env),
    timestamp: new Date().toISOString(),
  });
}
