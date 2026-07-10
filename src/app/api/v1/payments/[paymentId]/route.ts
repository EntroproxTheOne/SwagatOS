import { jsonOk, jsonError, parseJson } from "@/lib/api";
import { prisma } from "@/lib/db";
import { updatePaymentStatusSchema } from "@/lib/schemas";

type Ctx = { params: Promise<{ paymentId: string }> };

export async function GET(_req: Request, ctx: Ctx) {
  try {
    const { paymentId } = await ctx.params;
    const payment = await prisma.payment.findUnique({
      where: { id: paymentId },
      include: { booking: true },
    });
    if (!payment) return jsonError("Payment not found", 404);
    return jsonOk(payment);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function PATCH(request: Request, ctx: Ctx) {
  try {
    const { paymentId } = await ctx.params;
    const body = updatePaymentStatusSchema.parse(await parseJson(request));
    const payment = await prisma.payment.update({
      where: { id: paymentId },
      data: {
        status: body.status,
        method: body.method,
        paidAt: body.status === "PAID" ? new Date() : undefined,
      },
    });

    if (body.status === "PAID") {
      await prisma.booking.update({
        where: { id: payment.bookingId },
        data: { paymentStatus: "PAID", bookingStatus: "CONFIRMED" },
      });
    } else {
      await prisma.booking.update({
        where: { id: payment.bookingId },
        data: { paymentStatus: body.status },
      });
    }

    return jsonOk(payment);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed", 400);
  }
}
