import { jsonOk, jsonError, parseJson } from "@/lib/api";
import { prisma } from "@/lib/db";
import { updateProductSchema } from "@/lib/schemas";

type Ctx = { params: Promise<{ productId: string }> };

export async function GET(_req: Request, ctx: Ctx) {
  try {
    const { productId } = await ctx.params;
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) return jsonError("Product not found", 404);
    return jsonOk(product);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function PATCH(request: Request, ctx: Ctx) {
  try {
    const { productId } = await ctx.params;
    const body = updateProductSchema.parse(await parseJson(request));
    const product = await prisma.product.update({ where: { id: productId }, data: body });
    return jsonOk(product);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}

export async function DELETE(_req: Request, ctx: Ctx) {
  try {
    const { productId } = await ctx.params;
    const product = await prisma.product.update({
      where: { id: productId },
      data: { status: "ARCHIVED" },
    });
    return jsonOk(product);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
