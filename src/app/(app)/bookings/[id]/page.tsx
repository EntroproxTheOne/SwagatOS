import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { BookingActions, type SerializedBooking } from "./booking-actions";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function BookingDetailPage({ params }: Props) {
  const { id } = await params;

  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { items: { include: { product: true } }, payments: true, receipts: true },
  });

  if (!booking) return notFound();

  const serialized: SerializedBooking = JSON.parse(JSON.stringify(booking));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/bookings">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{booking.guestName}</h1>
          <p className="font-mono text-sm text-muted">{booking.bookingCode}</p>
        </div>
      </div>

      <BookingActions booking={serialized} />
    </div>
  );
}
