import { jsonCreated, jsonError, parseJson } from "@/lib/api";
import { getDefaultHotel, prisma } from "@/lib/db";
import { buildReceiptHtml, generateReceiptCode } from "@/lib/booking";
import { z } from "zod";

const schema = z.object({ bookingId: z.string() });

export async function POST(request: Request) {
  try {
    const hotel = await getDefaultHotel();
    const { bookingId } = schema.parse(await parseJson(request));
    const booking = await prisma.booking.findUniqueOrThrow({
      where: { id: bookingId },
      include: { items: { include: { product: true } }, payments: true },
    });
    const payment = booking.payments[0] ?? null;
    const html = buildReceiptHtml({ hotel, booking, payment });
    const receipt = await prisma.receipt.create({
      data: {
        hotelId: hotel.id,
        bookingId: booking.id,
        paymentId: payment?.id,
        receiptCode: generateReceiptCode(booking.bookingCode),
        htmlContent: html,
      },
    });
    return jsonCreated(receipt);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
