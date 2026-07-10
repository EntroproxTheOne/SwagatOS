import { jsonOk, jsonError, parseJson } from "@/lib/api";
import { prisma } from "@/lib/db";
import { updateKbSchema } from "@/lib/schemas";

type Ctx = { params: Promise<{ kbId: string }> };

export async function PATCH(request: Request, ctx: Ctx) {
  try {
    const { kbId } = await ctx.params;
    const body = updateKbSchema.parse(await parseJson(request));
    const item = await prisma.knowledgeBaseItem.update({ where: { id: kbId }, data: body });
    return jsonOk(item);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}

export async function DELETE(_req: Request, ctx: Ctx) {
  try {
    const { kbId } = await ctx.params;
    await prisma.knowledgeBaseItem.delete({ where: { id: kbId } });
    return jsonOk({ ok: true });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
