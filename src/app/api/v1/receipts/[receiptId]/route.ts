import { jsonOk, jsonError } from "@/lib/api";
import { prisma } from "@/lib/db";

type Ctx = { params: Promise<{ receiptId: string }> };

export async function GET(_req: Request, ctx: Ctx) {
  try {
    const { receiptId } = await ctx.params;
    const receipt = await prisma.receipt.findUnique({ where: { id: receiptId } });
    if (!receipt) return jsonError("Receipt not found", 404);
    return jsonOk(receipt);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 500);
  }
}
