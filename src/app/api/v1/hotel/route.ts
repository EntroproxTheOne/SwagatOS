import { jsonOk, jsonError, parseJson } from "@/lib/api";
import { getDefaultHotel, prisma } from "@/lib/db";
import { updateHotelSchema } from "@/lib/schemas";

export async function GET() {
  try {
    const hotel = await getDefaultHotel();
    return jsonOk(hotel);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function PATCH(request: Request) {
  try {
    const hotel = await getDefaultHotel();
    const body = updateHotelSchema.parse(await parseJson(request));
    const updated = await prisma.hotel.update({
      where: { id: hotel.id },
      data: body,
      include: { users: true },
    });
    return jsonOk(updated);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
