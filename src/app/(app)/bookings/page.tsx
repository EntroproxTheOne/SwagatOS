export const dynamic = "force-dynamic";

import Link from "next/link";
import { getDefaultHotel, prisma } from "@/lib/db";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusChip, bookingStatusTone, prettyStatus } from "@/components/ui/status-chip";
import { formatDate, formatINR } from "@/lib/utils";
import { Plus } from "lucide-react";

export default async function BookingsPage() {
  const hotel = await getDefaultHotel();

  const bookings = await prisma.booking.findMany({
    where: { hotelId: hotel.id },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Bookings</h1>
          <p className="text-sm text-muted">{bookings.length} total bookings at {hotel.name}.</p>
        </div>
        <Link href="/bookings/new">
          <Button>
            <Plus className="h-4 w-4" /> Add Booking
          </Button>
        </Link>
      </div>

      <Card className="overflow-x-auto p-0">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead>
            <tr className="border-b border-border text-muted">
              <th className="px-5 py-3 font-medium">Guest</th>
              <th className="px-5 py-3 font-medium">Code</th>
              <th className="px-5 py-3 font-medium">Product</th>
              <th className="px-5 py-3 font-medium">Dates</th>
              <th className="px-5 py-3 font-medium">Amount</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Payment</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="border-b border-border/60 hover:bg-surface-muted/50">
                <td className="px-5 py-3">
                  <Link href={`/bookings/${b.id}`} className="font-semibold hover:text-primary">
                    {b.guestName}
                  </Link>
                  <div className="text-xs text-muted">{b.guestPhone}</div>
                </td>
                <td className="px-5 py-3 font-mono text-xs text-muted">{b.bookingCode}</td>
                <td className="px-5 py-3">
                  {b.items[0]?.product.name ?? <span className="text-muted">—</span>}
                  {b.items.length > 1 && (
                    <span className="ml-1 text-xs text-muted">+{b.items.length - 1} more</span>
                  )}
                </td>
                <td className="px-5 py-3 text-xs">
                  <div>{formatDate(b.checkIn)}</div>
                  <div className="text-muted">→ {formatDate(b.checkOut)}</div>
                </td>
                <td className="px-5 py-3 font-semibold">{formatINR(b.amount)}</td>
                <td className="px-5 py-3">
                  <StatusChip
                    label={prettyStatus(b.bookingStatus)}
                    tone={bookingStatusTone(b.bookingStatus)}
                  />
                </td>
                <td className="px-5 py-3">
                  <StatusChip
                    label={prettyStatus(b.paymentStatus)}
                    tone={bookingStatusTone(b.paymentStatus)}
                  />
                </td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-sm text-muted">
                  No bookings yet.{" "}
                  <Link href="/bookings/new" className="font-medium text-primary underline">
                    Create your first booking
                  </Link>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
