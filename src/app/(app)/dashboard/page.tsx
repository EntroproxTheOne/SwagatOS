export const dynamic = "force-dynamic";

import Link from "next/link";
import { getDefaultHotel, prisma } from "@/lib/db";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusChip, bookingStatusTone, prettyStatus } from "@/components/ui/status-chip";
import { formatDate, formatINR } from "@/lib/utils";
import { startOfDay, endOfDay } from "date-fns";
import { Plus, CreditCard, BedDouble, Package } from "lucide-react";

export default async function DashboardPage() {
  const hotel = await getDefaultHotel();
  const today = startOfDay(new Date());

  const [bookings, products, payments, pendingPayments, todayCheckins] = await Promise.all([
    prisma.booking.findMany({
      where: { hotelId: hotel.id },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
    prisma.product.findMany({ where: { hotelId: hotel.id, status: "ACTIVE" } }),
    prisma.payment.findMany({ where: { hotelId: hotel.id } }),
    prisma.payment.findMany({
      where: { hotelId: hotel.id, status: "PENDING" },
      include: { booking: true },
      take: 5,
    }),
    prisma.booking.findMany({
      where: {
        hotelId: hotel.id,
        checkIn: { gte: today, lte: endOfDay(today) },
        bookingStatus: { in: ["CONFIRMED", "PENDING_PAYMENT"] },
      },
      include: { items: { include: { product: true } } },
    }),
  ]);

  const todayBookings = bookings.filter((b) => {
    const d = startOfDay(b.createdAt);
    return d.getTime() === today.getTime();
  }).length;

  const revenue = payments
    .filter((p) => p.status === "PAID")
    .reduce((sum, p) => sum + p.amount, 0);

  const needsAction = [
    ...pendingPayments.map((p) => ({
      id: p.id,
      label: `Pending payment · ${p.booking.guestName} · ${formatINR(p.amount)}`,
      href: `/bookings/${p.bookingId}`,
    })),
    ...bookings
      .filter((b) => b.bookingStatus === "CONFIRMED" && !b.confirmationSent)
      .map((b) => ({
        id: b.id,
        label: `Send confirmation · ${b.bookingCode}`,
        href: `/bookings/${b.id}`,
      })),
  ].slice(0, 5);

  const productCounts = products
    .filter((p) => p.type === "ROOM")
    .map((p) => ({
      name: p.name,
      count: bookings.filter((b) => b.items.some((i) => i.productId === p.id)).length,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 4);

  const maxCount = Math.max(...productCounts.map((p) => p.count), 1);

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-1 text-xs font-bold uppercase tracking-[0.12em] text-[#29695b]">Today&apos;s shift</p>
        <h1 className="font-serif text-3xl font-bold text-primary">Command Dashboard</h1>
        <p className="mt-1 text-sm text-muted">What needs action right now at {hotel.name}.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Today's Bookings", value: String(todayBookings || bookings.length), icon: Package, tone: "bg-[#d5f2e9] text-[#00342b]" },
          { label: "Pending Payments", value: String(pendingPayments.length), icon: CreditCard, tone: "bg-[#ffe088] text-[#574500]" },
          { label: "Active Products", value: String(products.length), icon: BedDouble, tone: "bg-[#e7e2d9] text-[#3f4945]" },
          { label: "Collected Revenue", value: formatINR(revenue), icon: CreditCard, tone: "bg-[#00342b] text-white" },
        ].map((stat) => (
          <Card key={stat.label} className="flex items-start justify-between border-t-[3px] border-t-[#29695b]">
            <div>
              <CardDescription>{stat.label}</CardDescription>
              <div className="mt-2 font-serif text-3xl font-bold text-primary">{stat.value}</div>
            </div>
            <div className={"rounded-md p-2 " + stat.tone}>
              <stat.icon className="h-5 w-5" />
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <CardTitle>Needs Action</CardTitle>
            <Link href="/bookings" className="text-sm font-medium text-primary">
              View all
            </Link>
          </div>
          {needsAction.length === 0 ? (
            <p className="text-sm text-muted">Nothing pending. New items will appear here.</p>
          ) : (
            <ul className="space-y-2">
              {needsAction.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between rounded-md border border-border px-3 py-2.5 text-sm hover:bg-surface-muted"
                  >
                    <span>{item.label}</span>
                    <StatusChip label="Needs action" tone="warning" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <CardTitle className="mb-4">Quick Actions</CardTitle>
          <div className="space-y-2">
            <Link href="/bookings/new">
              <Button className="w-full justify-start" variant="primary">
                <Plus className="h-4 w-4" /> Add Booking
              </Button>
            </Link>
            <Link href="/products">
              <Button className="w-full justify-start" variant="outline">
                <BedDouble className="h-4 w-4" /> Add Product
              </Button>
            </Link>
            <Link href="/payments">
              <Button className="w-full justify-start" variant="accent">
                <CreditCard className="h-4 w-4" /> Create Payment Link
              </Button>
            </Link>
          </div>
          {hotel.notes && (
            <div className="mt-5">
              <CardTitle className="mb-2 text-sm">Notes</CardTitle>
              <ul className="space-y-1 text-sm text-muted">
                {hotel.notes.split("\n").map((n) => (
                  <li key={n}>• {n}</li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 overflow-x-auto">
          <div className="mb-4 flex items-center justify-between">
            <CardTitle>Recent Bookings</CardTitle>
            <Link href="/bookings" className="text-sm font-medium text-primary">
              View all
            </Link>
          </div>
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-muted">
                <th className="pb-2 font-medium">Guest</th>
                <th className="pb-2 font-medium">Product</th>
                <th className="pb-2 font-medium">Stay</th>
                <th className="pb-2 font-medium">Amount</th>
                <th className="pb-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b border-border/70">
                  <td className="py-3">
                    <Link href={`/bookings/${b.id}`} className="font-medium hover:text-primary">
                      {b.guestName}
                    </Link>
                    <div className="text-xs text-muted">{b.bookingCode}</div>
                  </td>
                  <td className="py-3">{b.items[0]?.product.name ?? "—"}</td>
                  <td className="py-3">
                    {formatDate(b.checkIn)} → {formatDate(b.checkOut)}
                  </td>
                  <td className="py-3 font-semibold">{formatINR(b.amount)}</td>
                  <td className="py-3">
                    <StatusChip
                      label={prettyStatus(b.bookingStatus)}
                      tone={bookingStatusTone(b.bookingStatus)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between">
            <CardTitle>Top Products</CardTitle>
            <Link href="/products" className="text-sm font-medium text-primary">
              View all
            </Link>
          </div>
          <ul className="space-y-3">
            {productCounts.map((p, i) => (
              <li key={p.name}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>
                    {i + 1}. {p.name}
                  </span>
                  <span className="font-semibold">{p.count}</span>
                </div>
                <div className="h-2 rounded-full bg-surface-muted">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: `${(p.count / maxCount) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
          {todayCheckins.length > 0 && (
            <div className="mt-6">
              <CardTitle className="mb-2 text-sm">Today&apos;s Check-ins</CardTitle>
              <ul className="space-y-1 text-sm text-muted">
                {todayCheckins.map((b) => (
                  <li key={b.id}>
                    {b.guestName} · {b.items[0]?.product.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
