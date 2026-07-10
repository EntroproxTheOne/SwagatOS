import { jsonOk, jsonCreated, jsonError, parseJson } from "@/lib/api";
import { getDefaultHotel, prisma } from "@/lib/db";
import { createPaymentLinkSchema } from "@/lib/schemas";

export async function GET() {
  try {
    const hotel = await getDefaultHotel();
    const payments = await prisma.payment.findMany({
      where: { hotelId: hotel.id },
      include: { booking: { include: { items: { include: { product: true } } } } },
      orderBy: { createdAt: "desc" },
    });
    return jsonOk(payments);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function POST(request: Request) {
  try {
    const hotel = await getDefaultHotel();
    const body = createPaymentLinkSchema.parse(await parseJson(request));
    const booking = await prisma.booking.findUniqueOrThrow({ where: { id: body.bookingId } });
    const paymentLink = `https://pay.swagatos.app/link/${booking.bookingCode}`;

    const existing = await prisma.payment.findFirst({
      where: { bookingId: booking.id, status: "PENDING" },
    });

    const payment = existing
      ? await prisma.payment.update({
          where: { id: existing.id },
          data: { paymentLink, amount: booking.amount },
        })
      : await prisma.payment.create({
          data: {
            hotelId: hotel.id,
            bookingId: booking.id,
            amount: booking.amount,
            status: "PENDING",
            paymentLink,
            method: "UPI",
          },
        });

    await prisma.booking.update({
      where: { id: booking.id },
      data: { bookingStatus: "PENDING_PAYMENT", paymentStatus: "PENDING" },
    });

    return jsonCreated(payment);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
