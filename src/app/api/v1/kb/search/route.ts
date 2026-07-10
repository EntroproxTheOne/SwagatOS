import { jsonOk, jsonError, parseJson } from "@/lib/api";
import { getDefaultHotel, prisma } from "@/lib/db";
import { kbSearchSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  try {
    const hotel = await getDefaultHotel();
    const body = kbSearchSchema.parse(await parseJson(request));
    const items = await prisma.knowledgeBaseItem.findMany({
      where: {
        hotelId: hotel.id,
        active: true,
        ...(body.language ? { language: body.language } : {}),
      },
    });
    const q = body.query.toLowerCase();
    const results = items
      .map((item) => {
        const hay = `${item.question} ${item.answer} ${item.category}`.toLowerCase();
        let score = 0;
        for (const word of q.split(/\s+/).filter((w) => w.length > 2)) {
          if (hay.includes(word)) score += 1;
        }
        if (hay.includes(q)) score += 3;
        return { ...item, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
    return jsonOk(results);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
