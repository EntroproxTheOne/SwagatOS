import { jsonOk, jsonCreated, jsonError, parseJson } from "@/lib/api";
import { getDefaultHotel, prisma } from "@/lib/db";
import { createProductSchema } from "@/lib/schemas";
import { addDays, startOfDay } from "date-fns";

export async function GET() {
  try {
    const hotel = await getDefaultHotel();
    const products = await prisma.product.findMany({
      where: { hotelId: hotel.id },
      orderBy: [{ type: "asc" }, { name: "asc" }],
    });
    return jsonOk(products);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function POST(request: Request) {
  try {
    const hotel = await getDefaultHotel();
    const body = createProductSchema.parse(await parseJson(request));
    const product = await prisma.product.create({
      data: { ...body, hotelId: hotel.id },
    });

    if (product.type === "ROOM") {
      const today = startOfDay(new Date());
      for (let i = 0; i < 30; i++) {
        await prisma.inventoryDay.create({
          data: {
            productId: product.id,
            date: addDays(today, i),
            available: product.quantity,
            rate: product.basePrice,
            status: "AVAILABLE",
          },
        });
      }
    }

    return jsonCreated(product);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
