import { jsonOk, parseJson } from "@/lib/api";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = (await parseJson(request)) as {
      paymentId?: string;
      bookingCode?: string;
      status?: "PAID" | "FAILED";
    };

    if (body.paymentId) {
      const payment = await prisma.payment.update({
        where: { id: body.paymentId },
        data: {
          status: body.status ?? "PAID",
          paidAt: body.status !== "FAILED" ? new Date() : undefined,
        },
      });
      if ((body.status ?? "PAID") === "PAID") {
        await prisma.booking.update({
          where: { id: payment.bookingId },
          data: { paymentStatus: "PAID", bookingStatus: "CONFIRMED" },
        });
      }
      return jsonOk({ ok: true, payment });
    }

    return jsonOk({ received: true });
  } catch {
    return jsonOk({ received: true });
  }
}
