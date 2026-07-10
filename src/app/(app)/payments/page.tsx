export const dynamic = "force-dynamic";

import { getDefaultHotel, prisma } from "@/lib/db";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { StatusChip, bookingStatusTone, prettyStatus } from "@/components/ui/status-chip";
import { formatINR, formatDate, formatDateTime } from "@/lib/utils";
import { CreditCard, TrendingUp, AlertCircle, Link2 } from "lucide-react";
import { CreatePaymentLinkCard } from "./_create-link-card";

export default async function PaymentsPage() {
  const hotel = await getDefaultHotel();

  const payments = await prisma.payment.findMany({
    where: { hotelId: hotel.id },
    include: { booking: { include: { items: { include: { product: true } } } } },
    orderBy: { createdAt: "desc" },
  });

  const collected = payments.filter((p) => p.status === "PAID").reduce((s, p) => s + p.amount, 0);
  const pending = payments.filter((p) => p.status === "PENDING").reduce((s, p) => s + p.amount, 0);
  const failed = payments.filter((p) => p.status === "FAILED").reduce((s, p) => s + p.amount, 0);
  const linksCount = payments.filter((p) => p.paymentLink).length;

  const methodBreakdown = payments
    .filter((p) => p.status === "PAID" && p.method)
    .reduce<Record<string, number>>((acc, p) => {
      const m = p.method!;
      acc[m] = (acc[m] ?? 0) + p.amount;
      return acc;
    }, {});

  const statusBreakdown = [
    { label: "Paid", count: payments.filter((p) => p.status === "PAID").length, tone: "success" as const },
    { label: "Pending", count: payments.filter((p) => p.status === "PENDING").length, tone: "warning" as const },
    { label: "Failed", count: payments.filter((p) => p.status === "FAILED").length, tone: "danger" as const },
    { label: "Expired", count: payments.filter((p) => p.status === "EXPIRED").length, tone: "neutral" as const },
  ].filter((s) => s.count > 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Payments</h1>
        <p className="text-sm text-muted">{payments.length} payment records for {hotel.name}.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Collected", value: formatINR(collected), icon: TrendingUp, tone: "primary" },
          { label: "Pending", value: formatINR(pending), icon: AlertCircle, tone: "warning" },
          { label: "Failed / Expired", value: formatINR(failed), icon: CreditCard, tone: "danger" },
          { label: "Payment Links", value: String(linksCount), icon: Link2, tone: "accent" },
        ].map((s) => (
          <Card key={s.label} className="flex items-start justify-between">
            <div>
              <CardDescription>{s.label}</CardDescription>
              <div className={`mt-2 text-2xl font-bold ${s.tone === "warning" ? "text-warning" : s.tone === "danger" ? "text-danger" : s.tone === "accent" ? "text-accent-fg" : "text-primary"}`}>
                {s.value}
              </div>
            </div>
            <div className="rounded-md bg-primary/10 p-2 text-primary">
              <s.icon className="h-5 w-5" />
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="overflow-x-auto p-0">
            <div className="border-b border-border px-5 py-4">
              <CardTitle>Payment Records</CardTitle>
            </div>
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-border text-muted">
                  <th className="px-5 py-3 font-medium">Guest</th>
                  <th className="px-5 py-3 font-medium">Booking</th>
                  <th className="px-5 py-3 font-medium">Amount</th>
                  <th className="px-5 py-3 font-medium">Method</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p.id} className="border-b border-border/60 hover:bg-surface-muted/40">
                    <td className="px-5 py-3">
                      <div className="font-medium">{p.booking.guestName}</div>
                      <div className="text-xs text-muted">{p.booking.guestPhone}</div>
                    </td>
                    <td className="px-5 py-3">
                      <a href={`/bookings/${p.bookingId}`} className="font-mono text-xs text-primary hover:underline">
                        {p.booking.bookingCode}
                      </a>
                      {p.paymentLink && (
                        <a href={p.paymentLink} target="_blank" rel="noopener noreferrer" className="ml-2 text-xs text-muted underline">
                          link ↗
                        </a>
                      )}
                    </td>
                    <td className="px-5 py-3 font-semibold">{formatINR(p.amount)}</td>
                    <td className="px-5 py-3 text-muted">{p.method ?? "—"}</td>
                    <td className="px-5 py-3">
                      <StatusChip label={prettyStatus(p.status)} tone={bookingStatusTone(p.status)} />
                    </td>
                    <td className="px-5 py-3 text-xs text-muted">
                      {p.paidAt ? formatDate(p.paidAt) : formatDateTime(p.createdAt)}
                    </td>
                  </tr>
                ))}
                {payments.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-8 text-center text-sm text-muted">
                      No payment records yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardTitle className="mb-4">Create Payment Link</CardTitle>
            <CreatePaymentLinkCard />
          </Card>

          <Card>
            <CardTitle className="mb-4">By Status</CardTitle>
            <ul className="space-y-2">
              {statusBreakdown.map((s) => (
                <li key={s.label} className="flex items-center justify-between text-sm">
                  <StatusChip label={s.label} tone={s.tone} />
                  <span className="font-semibold">{s.count}</span>
                </li>
              ))}
            </ul>
          </Card>

          {Object.keys(methodBreakdown).length > 0 && (
            <Card>
              <CardTitle className="mb-4">By Method</CardTitle>
              <ul className="space-y-2">
                {Object.entries(methodBreakdown)
                  .sort(([, a], [, b]) => b - a)
                  .map(([method, amount]) => (
                    <li key={method} className="flex items-center justify-between text-sm">
                      <span className="text-muted">{method}</span>
                      <span className="font-semibold">{formatINR(amount)}</span>
                    </li>
                  ))}
              </ul>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
