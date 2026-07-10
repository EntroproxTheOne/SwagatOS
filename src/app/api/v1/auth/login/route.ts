import { jsonOk, jsonError, parseJson } from "@/lib/api";
import { prisma } from "@/lib/db";
import {
  createSessionToken,
  SESSION_COOKIE_NAME,
  sessionCookieOptions,
  verifyPassword,
} from "@/lib/auth";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const body = loginSchema.parse(await parseJson(request));
    const user = await prisma.user.findUnique({
      where: { email: body.email.toLowerCase() },
      include: { hotel: true },
    });

    if (!user || !(await verifyPassword(body.password, user.passwordHash))) {
      return jsonError("Invalid email or password", 401);
    }

    const token = await createSessionToken(user.id);
    const response = jsonOk({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      hotelId: user.hotelId,
      hotelName: user.hotel?.name ?? null,
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, sessionCookieOptions());
    return response;
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Login failed", 400);
  }
}
