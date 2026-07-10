import { jsonOk, jsonError } from "@/lib/api";
import { prisma } from "@/lib/db";

type Ctx = { params: Promise<{ bookingId: string }> };

export async function POST(_req: Request, ctx: Ctx) {
  try {
    const { bookingId } = await ctx.params;
    const booking = await prisma.booking.update({
      where: { id: bookingId },
      data: {
        bookingStatus: "CONFIRMED",
        paymentStatus: "PAID",
        confirmationSent: true,
      },
      include: { items: { include: { product: true } }, payments: true },
    });
    return jsonOk(booking);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
