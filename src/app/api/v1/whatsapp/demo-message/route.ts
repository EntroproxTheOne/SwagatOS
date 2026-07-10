import { jsonOk, jsonError, parseJson } from "@/lib/api";
import { whatsappDemoMessageSchema } from "@/lib/schemas";
import { handleWhatsAppDemoMessage } from "@/lib/whatsapp-bot";
import { getDefaultHotel, prisma } from "@/lib/db";

export async function GET() {
  try {
    const hotel = await getDefaultHotel();
    const conversations = await prisma.whatsAppConversation.findMany({
      where: { hotelId: hotel.id },
      include: {
        messages: { orderBy: { createdAt: "asc" } },
        bookings: {
          include: {
            items: { include: { product: true } },
            payments: true,
          },
        },
      },
      orderBy: { updatedAt: "desc" },
      take: 10,
    });
    return jsonOk(conversations);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function POST(request: Request) {
  try {
    const body = whatsappDemoMessageSchema.parse(await parseJson(request));
    const conversation = await handleWhatsAppDemoMessage(body);
    return jsonOk(conversation);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
