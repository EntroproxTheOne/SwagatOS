import { jsonOk, jsonError } from "@/lib/api";
import { getDefaultHotel, prisma } from "@/lib/db";
import { addDays, parseISO, startOfDay } from "date-fns";

export async function GET(request: Request) {
  try {
    const hotel = await getDefaultHotel();
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");
    const checkIn = searchParams.get("checkIn");
    const checkOut = searchParams.get("checkOut");
    const from = searchParams.get("from");
    const to = searchParams.get("to");
    const days = Number(searchParams.get("days") || 10);

    if (productId && checkIn && checkOut) {
      const daysData = await prisma.inventoryDay.findMany({
        where: {
          productId,
          date: { gte: parseISO(checkIn), lt: parseISO(checkOut) },
        },
        orderBy: { date: "asc" },
      });
      const minAvail = daysData.length ? Math.min(...daysData.map((d) => d.available)) : 0;
      return jsonOk({ productId, checkIn, checkOut, available: minAvail, days: daysData });
    }

    const start = from ? parseISO(from) : startOfDay(new Date());
    const end = to ? parseISO(to) : addDays(start, days - 1);

    const rooms = await prisma.product.findMany({
      where: { hotelId: hotel.id, type: "ROOM", status: { not: "ARCHIVED" } },
      include: {
        inventoryDays: {
          where: { date: { gte: start, lte: end } },
          orderBy: { date: "asc" },
        },
      },
      orderBy: { name: "asc" },
    });

    return jsonOk({ from: start, to: end, rooms });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 500);
  }
}
