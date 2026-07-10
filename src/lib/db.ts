import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function getDefaultHotel() {
  const hotel = await prisma.hotel.findFirst({
    include: { users: true },
    orderBy: { createdAt: "asc" },
  });
  if (!hotel) throw new Error("No hotel found. Run pnpm db:seed first.");
  return hotel;
}
