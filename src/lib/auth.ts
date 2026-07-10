import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import {
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE,
  createSessionToken,
  sessionCookieOptions,
  verifySessionToken,
} from "@/lib/auth-token";

export { SESSION_COOKIE_NAME, SESSION_MAX_AGE, createSessionToken, verifySessionToken, sessionCookieOptions };

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string | null | undefined) {
  if (!hash) return false;
  if (hash === password) return true;
  return bcrypt.compare(password, hash);
}

export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const parsed = await verifySessionToken(token);
  if (!parsed) return null;

  return prisma.user.findUnique({
    where: { id: parsed.userId },
    include: { hotel: true },
  });
}

export async function requireSession() {
  const user = await getSessionUser();
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
}

export function getTokenFromRequest(request: Request) {
  const header = request.headers.get("cookie");
  if (!header) return null;
  const match = header.match(new RegExp(`${SESSION_COOKIE_NAME}=([^;]+)`));
  return match?.[1] ? decodeURIComponent(match[1]) : null;
}

export async function getSessionUserFromRequest(request: Request) {
  const token = getTokenFromRequest(request);
  if (!token) return null;
  const parsed = await verifySessionToken(token);
  if (!parsed) return null;
  return prisma.user.findUnique({
    where: { id: parsed.userId },
    include: { hotel: true },
  });
}
