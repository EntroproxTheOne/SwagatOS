import { jsonOk, jsonError, parseJson } from "@/lib/api";
import { prisma } from "@/lib/db";
import { updateBookingSchema } from "@/lib/schemas";
import { parseISO } from "date-fns";

type Ctx = { params: Promise<{ bookingId: string }> };

export async function GET(_req: Request, ctx: Ctx) {
  try {
    const { bookingId } = await ctx.params;
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { items: { include: { product: true } }, payments: true, receipts: true },
    });
    if (!booking) return jsonError("Booking not found", 404);
    return jsonOk(booking);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function PATCH(request: Request, ctx: Ctx) {
  try {
    const { bookingId } = await ctx.params;
    const body = updateBookingSchema.parse(await parseJson(request));
    const data: Record<string, unknown> = { ...body };
    if (body.checkIn) data.checkIn = parseISO(body.checkIn);
    if (body.checkOut) data.checkOut = parseISO(body.checkOut);
    delete data.productId;
    delete data.addonIds;

    const booking = await prisma.booking.update({
      where: { id: bookingId },
      data,
      include: { items: { include: { product: true } }, payments: true, receipts: true },
    });
    return jsonOk(booking);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
