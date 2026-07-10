import { jsonOk, jsonError, parseJson } from "@/lib/api";
import { prisma } from "@/lib/db";
import { inventoryRateSchema } from "@/lib/schemas";
import { parseISO } from "date-fns";

export async function PATCH(request: Request) {
  try {
    const body = inventoryRateSchema.parse(await parseJson(request));
    const date = parseISO(body.date);
    const product = await prisma.product.findUniqueOrThrow({ where: { id: body.productId } });
    let status = body.status;
    if (!status && body.available !== undefined) {
      if (body.available === 0) status = "SOLD_OUT";
      else if (body.available <= 2) status = "LOW";
      else status = "AVAILABLE";
    }

    const day = await prisma.inventoryDay.upsert({
      where: { productId_date: { productId: body.productId, date } },
      create: {
        productId: body.productId,
        date,
        available: body.available ?? product.quantity,
        rate: body.rate,
        status: status ?? "AVAILABLE",
      },
      update: {
        rate: body.rate,
        ...(body.available !== undefined ? { available: body.available } : {}),
        ...(status ? { status } : {}),
      },
    });
    return jsonOk(day);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
