import { jsonOk, jsonError, parseJson } from "@/lib/api";
import { prisma } from "@/lib/db";
import {
  createSessionToken,
  hashPassword,
  SESSION_COOKIE_NAME,
  sessionCookieOptions,
} from "@/lib/auth";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  hotelName: z.string().min(2, "Hotel name is required"),
  hotelLocation: z.string().optional(),
  phone: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = registerSchema.parse(await parseJson(request));
    const email = body.email.toLowerCase();

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return jsonError("An account with this email already exists", 409);
    }

    const passwordHash = await hashPassword(body.password);

    const user = await prisma.$transaction(async (tx) => {
      const hotel = await tx.hotel.create({
        data: {
          name: body.hotelName.trim(),
          location: body.hotelLocation?.trim() || null,
          email,
          contactNumber: body.phone?.trim() || null,
        },
      });

      return tx.user.create({
        data: {
          name: body.name.trim(),
          email,
          phone: body.phone?.trim() || null,
          role: "Admin",
          passwordHash,
          hotelId: hotel.id,
        },
        include: { hotel: true },
      });
    });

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
    return jsonError(e instanceof Error ? e.message : "Registration failed", 400);
  }
}
