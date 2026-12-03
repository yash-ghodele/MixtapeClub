export interface PagesEnv {
  FIREBASE_ADMIN_PROJECT_ID?: string;
  FIREBASE_ADMIN_CLIENT_EMAIL?: string;
  FIREBASE_ADMIN_PRIVATE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  EMAIL_FROM_ADDRESS?: string;
  NEXT_PUBLIC_SITE_URL?: string;
  POLICY_VERSION?: string;
}

export interface PagesContext {
  request: Request;
  env: PagesEnv;
  waitUntil?: (promise: Promise<unknown>) => void;
}

export const CURRENT_POLICY_VERSION = "v1.0-2026-12";

export function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export async function sha256Hex(input: string, sliceLen?: number): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const hex = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return sliceLen ? hex.slice(0, sliceLen) : hex;
}

export function randomHex(byteCount = 4): string {
  const arr = new Uint8Array(byteCount);
  crypto.getRandomValues(arr);
  return Array.from(arr)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

export function isValidEmail(email: unknown): email is string {
  return (
    typeof email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  );
}

export async function verifyTurnstile(
  token: unknown,
  env: PagesEnv,
  remoteIp?: string | null
): Promise<{ success: boolean; error?: string }> {
  const secret = env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // Allow when Turnstile secret is not configured in preview/initial deploy.
    return { success: true };
  }
  if (typeof token !== "string" || !token) {
    return { success: false, error: "Please complete the verification check" };
  }

  try {
    const body = new URLSearchParams({ secret, response: token });
    if (remoteIp) body.set("remoteip", remoteIp);

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      }
    );
    const data = (await res.json()) as { success?: boolean };
    if (!data.success) {
      return { success: false, error: "Verification failed. Please try again." };
    }
    return { success: true };
  } catch {
    return { success: false, error: "Unable to verify request right now." };
  }
}

export async function sendResendEmail(
  env: PagesEnv,
  params: { to: string; subject: string; heading: string; bodyHtml: string }
): Promise<void> {
  if (!env.RESEND_API_KEY) return;

  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "https://mixtapeclub.pages.dev";
  const from = env.EMAIL_FROM_ADDRESS || "MIXTAPE CLUB <onboarding@resend.dev>";

  const html = `
  <div style="background:#f7f4ee;padding:32px 16px;font-family:Inter,Arial,sans-serif;color:#15191A;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e5e0d5;border-radius:4px;overflow:hidden;">
      <div style="padding:24px 28px;border-bottom:1px solid #ece7dc;text-align:left;">
        <strong style="font-size:16px;letter-spacing:0.06em;color:#15191A;">MIXTAPE CLUB®</strong>
        <span style="display:block;font-size:11px;color:#777777;margin-top:4px;">PLAY IT. SING IT. FEEL IT.</span>
      </div>
      <div style="padding:28px;">
        <h1 style="margin:0 0 14px;font-size:22px;color:#111111;">${params.heading}</h1>
        ${params.bodyHtml}
      </div>
      <div style="padding:18px 28px;background:#f7f4ee;border-top:1px solid #ece7dc;font-size:11px;color:#666666;">
        MIXTAPE CLUB® · Chhatrapati Sambhajinagar · @mixtapeclub.live<br/>
        <a href="${baseUrl}/unsubscribe" style="color:#F15B36;">Manage preferences / Unsubscribe</a>
      </div>
    </div>
  </div>`;

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: params.to,
      subject: params.subject,
      html,
      headers: {
        "List-Unsubscribe": `<${baseUrl}/unsubscribe>`,
      },
    }),
  });
}

export function isFirebaseRestConfigured(env: PagesEnv): boolean {
  return Boolean(
    env.FIREBASE_ADMIN_PROJECT_ID &&
      env.FIREBASE_ADMIN_CLIENT_EMAIL &&
      env.FIREBASE_ADMIN_PRIVATE_KEY
  );
}

function base64UrlEncode(input: Uint8Array | string): string {
  const bytes =
    typeof input === "string" ? new TextEncoder().encode(input) : input;
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function pemToArrayBuffer(pem: string): ArrayBuffer {
  const normalized = pem
    .replace(/\\n/g, "\n")
    .replace(/-----BEGIN PRIVATE KEY-----/g, "")
    .replace(/-----END PRIVATE KEY-----/g, "")
    .replace(/\s+/g, "");
  const binary = atob(normalized);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

async function getGoogleAccessToken(env: PagesEnv): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64UrlEncode(
    JSON.stringify({
      iss: env.FIREBASE_ADMIN_CLIENT_EMAIL,
      scope: "https://www.googleapis.com/auth/datastore",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  );
  const signingInput = `${header}.${claim}`;
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemToArrayBuffer(env.FIREBASE_ADMIN_PRIVATE_KEY!),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(signingInput)
  );
  const jwt = `${signingInput}.${base64UrlEncode(new Uint8Array(sig))}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }).toString(),
  });

  if (!tokenRes.ok) {
    throw new Error(`OAuth token exchange failed (${tokenRes.status})`);
  }
  const tokenJson = (await tokenRes.json()) as { access_token: string };
  return tokenJson.access_token;
}

type FirestoreValue =
  | { stringValue: string }
  | { integerValue: string }
  | { doubleValue: number }
  | { booleanValue: boolean }
  | { nullValue: null }
  | { timestampValue: string }
  | { arrayValue: { values?: FirestoreValue[] } }
  | { mapValue: { fields: Record<string, FirestoreValue> } };

function toFirestoreValue(val: unknown): FirestoreValue {
  if (val === null || val === undefined) return { nullValue: null };
  if (val instanceof Date) return { timestampValue: val.toISOString() };
  if (typeof val === "boolean") return { booleanValue: val };
  if (typeof val === "number") {
    return Number.isInteger(val)
      ? { integerValue: String(val) }
      : { doubleValue: val };
  }
  if (typeof val === "string") return { stringValue: val };
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map((v) => toFirestoreValue(v)) } };
  }
  if (typeof val === "object") {
    const fields: Record<string, FirestoreValue> = {};
    for (const [k, v] of Object.entries(val)) {
      if (v !== undefined) fields[k] = toFirestoreValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

function toFirestoreFields(data: Record<string, unknown>): Record<string, FirestoreValue> {
  const fields: Record<string, FirestoreValue> = {};
  for (const [k, v] of Object.entries(data)) {
    if (v !== undefined) fields[k] = toFirestoreValue(v);
  }
  return fields;
}

function docsBaseUrl(env: PagesEnv): string {
  return `https://firestore.googleapis.com/v1/projects/${env.FIREBASE_ADMIN_PROJECT_ID}/databases/(default)/documents`;
}

export async function firestoreGetDoc(
  env: PagesEnv,
  collection: string,
  docId: string
): Promise<{ exists: boolean; data?: Record<string, unknown> }> {
  const token = await getGoogleAccessToken(env);
  const res = await fetch(`${docsBaseUrl(env)}/${collection}/${docId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 404) return { exists: false };
  if (!res.ok) throw new Error(`Firestore GET failed (${res.status})`);
  const json = (await res.json()) as { fields?: Record<string, Record<string, unknown>> };
  const parsed: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(json.fields ?? {})) {
    if ("stringValue" in v) parsed[k] = v.stringValue;
    else if ("integerValue" in v) parsed[k] = Number(v.integerValue);
    else if ("doubleValue" in v) parsed[k] = Number(v.doubleValue);
    else if ("booleanValue" in v) parsed[k] = v.booleanValue;
    else if ("nullValue" in v) parsed[k] = null;
  }
  return { exists: true, data: parsed };
}

export async function firestoreSetDoc(
  env: PagesEnv,
  collection: string,
  docId: string,
  data: Record<string, unknown>
): Promise<void> {
  const token = await getGoogleAccessToken(env);
  const res = await fetch(`${docsBaseUrl(env)}/${collection}/${docId}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ fields: toFirestoreFields(data) }),
  });
  if (!res.ok) throw new Error(`Firestore SET failed (${res.status})`);
}

export async function firestorePatchDoc(
  env: PagesEnv,
  collection: string,
  docId: string,
  data: Record<string, unknown>
): Promise<void> {
  const token = await getGoogleAccessToken(env);
  const params = new URLSearchParams();
  for (const key of Object.keys(data)) {
    params.append("updateMask.fieldPaths", key);
  }
  const res = await fetch(
    `${docsBaseUrl(env)}/${collection}/${docId}?${params.toString()}`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ fields: toFirestoreFields(data) }),
    }
  );
  if (!res.ok) throw new Error(`Firestore PATCH failed (${res.status})`);
}

export async function firestoreAddDoc(
  env: PagesEnv,
  collection: string,
  data: Record<string, unknown>
): Promise<string> {
  const token = await getGoogleAccessToken(env);
  const res = await fetch(`${docsBaseUrl(env)}/${collection}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ fields: toFirestoreFields(data) }),
  });
  if (!res.ok) throw new Error(`Firestore ADD failed (${res.status})`);
  const created = (await res.json()) as { name: string };
  return created.name.split("/").pop() || created.name;
}
