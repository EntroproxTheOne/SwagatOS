import { jsonOk, jsonCreated, jsonError, parseJson } from "@/lib/api";
import { getDefaultHotel, prisma } from "@/lib/db";
import { createBookingSchema } from "@/lib/schemas";
import { calcNights, generateBookingCode, reduceInventoryForBooking } from "@/lib/booking";
import { parseISO } from "date-fns";

export async function GET() {
  try {
    const hotel = await getDefaultHotel();
    const bookings = await prisma.booking.findMany({
      where: { hotelId: hotel.id },
      include: {
        items: { include: { product: true } },
        payments: true,
        receipts: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return jsonOk(bookings);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function POST(request: Request) {
  try {
    const hotel = await getDefaultHotel();
    const body = createBookingSchema.parse(await parseJson(request));
    const checkIn = parseISO(body.checkIn);
    const checkOut = parseISO(body.checkOut);
    const nights = calcNights(checkIn, checkOut);
    const product = await prisma.product.findUniqueOrThrow({ where: { id: body.productId } });
    const addons = body.addonIds.length
      ? await prisma.product.findMany({ where: { id: { in: body.addonIds } } })
      : [];

    const roomAmount = (body.amount ?? product.basePrice * nights);
    const addonAmount = addons.reduce((sum, a) => sum + a.basePrice, 0);
    const amount = body.amount ?? roomAmount + addonAmount;

    const booking = await prisma.booking.create({
      data: {
        bookingCode: generateBookingCode(),
        hotelId: hotel.id,
        guestName: body.guestName,
        guestPhone: body.guestPhone,
        guestEmail: body.guestEmail,
        source: body.source,
        checkIn,
        checkOut,
        guests: body.guests,
        amount,
        paymentStatus: body.paymentStatus ?? "PENDING",
        bookingStatus: body.bookingStatus ?? "PENDING_PAYMENT",
        specialNotes: body.specialNotes,
        items: {
          create: [
            { productId: product.id, quantity: 1, unitPrice: product.basePrice, nights },
            ...addons.map((a) => ({
              productId: a.id,
              quantity: 1,
              unitPrice: a.basePrice,
              nights: 1,
            })),
          ],
        },
      },
      include: { items: { include: { product: true } }, payments: true },
    });

    if (product.type === "ROOM") {
      await reduceInventoryForBooking(product.id, checkIn, checkOut, 1);
    }

    return jsonCreated(booking);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
