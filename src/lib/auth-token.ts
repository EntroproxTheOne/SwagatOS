export const SESSION_COOKIE_NAME = "swagatos_session";
export const SESSION_MAX_AGE = 7 * 24 * 60 * 60; // 7 days

const encoder = new TextEncoder();

export function getAuthSecret() {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret) throw new Error("BETTER_AUTH_SECRET is not set");
  return secret;
}

function bytesToBase64Url(bytes: Uint8Array) {
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToString(b64: string) {
  const pad = b64.length % 4 === 0 ? "" : "=".repeat(4 - (b64.length % 4));
  const base64 = b64.replace(/-/g, "+").replace(/_/g, "/") + pad;
  return atob(base64);
}

async function signPayload(payload: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(getAuthSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return bytesToBase64Url(new Uint8Array(sig));
}

function timingSafeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function createSessionToken(userId: string) {
  const exp = Date.now() + SESSION_MAX_AGE * 1000;
  const payload = `${userId}:${exp}`;
  const sig = await signPayload(payload);
  return `${bytesToBase64Url(encoder.encode(payload))}.${sig}`;
}

export async function verifySessionToken(token: string): Promise<{ userId: string } | null> {
  const dot = token.indexOf(".");
  if (dot === -1) return null;
  const payloadB64 = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!payloadB64 || !sig) return null;

  let payload: string;
  try {
    payload = base64UrlToString(payloadB64);
  } catch {
    return null;
  }

  const expected = await signPayload(payload);
  if (!timingSafeEqual(sig, expected)) return null;

  const colon = payload.indexOf(":");
  if (colon === -1) return null;
  const userId = payload.slice(0, colon);
  const exp = Number(payload.slice(colon + 1));
  if (!userId || !exp || Date.now() > exp) return null;
  return { userId };
}

export function sessionCookieOptions(maxAge = SESSION_MAX_AGE) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}
