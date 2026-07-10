import { jsonOk, jsonCreated, jsonError, parseJson } from "@/lib/api";
import { getDefaultHotel, prisma } from "@/lib/db";
import { createKbSchema } from "@/lib/schemas";

export async function GET(request: Request) {
  try {
    const hotel = await getDefaultHotel();
    const { searchParams } = new URL(request.url);
    const language = searchParams.get("language");
    const category = searchParams.get("category");
    const items = await prisma.knowledgeBaseItem.findMany({
      where: {
        hotelId: hotel.id,
        ...(language ? { language } : {}),
        ...(category ? { category } : {}),
      },
      orderBy: [{ category: "asc" }, { updatedAt: "desc" }],
    });
    return jsonOk(items);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function POST(request: Request) {
  try {
    const hotel = await getDefaultHotel();
    const body = createKbSchema.parse(await parseJson(request));
    const item = await prisma.knowledgeBaseItem.create({
      data: { ...body, hotelId: hotel.id },
    });
    return jsonCreated(item);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
