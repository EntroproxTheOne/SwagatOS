import { jsonOk, jsonError, parseJson } from "@/lib/api";
import { prisma } from "@/lib/db";
import { inventoryBlockSchema } from "@/lib/schemas";
import { parseISO } from "date-fns";

export async function POST(request: Request) {
  try {
    const body = inventoryBlockSchema.parse(await parseJson(request));
    const date = parseISO(body.date);
    const day = await prisma.inventoryDay.upsert({
      where: { productId_date: { productId: body.productId, date } },
      create: {
        productId: body.productId,
        date,
        available: body.available ?? 0,
        rate: 0,
        status: "BLOCKED",
      },
      update: {
        available: body.available ?? 0,
        status: "BLOCKED",
      },
    });
    return jsonOk(day);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
