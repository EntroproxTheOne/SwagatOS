"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { StatusChip, bookingStatusTone, prettyStatus } from "@/components/ui/status-chip";
import { formatINR, formatDate, formatDateTime, nightsBetween } from "@/lib/utils";
import { api } from "@/lib/client-api";

type BookingItem = {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  nights: number;
  product: { id: string; name: string; type: string; basePrice: number };
};

type PaymentRecord = {
  id: string;
  amount: number;
  status: string;
  method: string | null;
  paymentLink: string | null;
  paidAt: string | null;
  createdAt: string;
};

type ReceiptRecord = {
  id: string;
  receiptCode: string;
  createdAt: string;
};

export type SerializedBooking = {
  id: string;
  bookingCode: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string | null;
  source: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  amount: number;
  paymentStatus: string;
  bookingStatus: string;
  specialNotes: string | null;
  confirmationSent: boolean;
  createdAt: string;
  items: BookingItem[];
  payments: PaymentRecord[];
  receipts: ReceiptRecord[];
};

export function BookingActions({ booking: initial }: { booking: SerializedBooking }) {
  const router = useRouter();
  const [booking, setBooking] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  const [form, setForm] = useState({
    guestName: initial.guestName,
    guestPhone: initial.guestPhone,
    guestEmail: initial.guestEmail ?? "",
    checkIn: initial.checkIn.slice(0, 10),
    checkOut: initial.checkOut.slice(0, 10),
    guests: initial.guests,
    source: initial.source,
    specialNotes: initial.specialNotes ?? "",
    amount: initial.amount,
    paymentStatus: initial.paymentStatus,
    bookingStatus: initial.bookingStatus,
  });

  const u = (k: string, v: string | number) => setForm((f) => ({ ...f, [k]: v }));

  const showToast = (msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await api<SerializedBooking>(`/bookings/${booking.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          guestName: form.guestName,
          guestPhone: form.guestPhone,
          guestEmail: form.guestEmail || null,
          checkIn: form.checkIn,
          checkOut: form.checkOut,
          guests: Number(form.guests),
          source: form.source,
          specialNotes: form.specialNotes || null,
          amount: Number(form.amount),
          paymentStatus: form.paymentStatus,
          bookingStatus: form.bookingStatus,
        }),
      });
      setBooking(updated);
      showToast("Booking saved successfully.");
      router.refresh();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Save failed", false);
    } finally {
      setSaving(false);
    }
  };

  const doAction = async (key: string, action: () => Promise<void>) => {
    setActionLoading(key);
    try {
      await action();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Action failed", false);
    } finally {
      setActionLoading(null);
    }
  };

  const sendConfirmation = () =>
    doAction("confirm", async () => {
      const updated = await api<SerializedBooking>(`/bookings/${booking.id}`, {
        method: "PATCH",
        body: JSON.stringify({ confirmationSent: true, bookingStatus: "CONFIRMED" }),
      });
      setBooking(updated);
      setForm((f) => ({ ...f, bookingStatus: "CONFIRMED" }));
      showToast("Confirmation marked as sent.");
      router.refresh();
    });

  const createPaymentLink = () =>
    doAction("paylink", async () => {
      const pmt = await api<{ id: string; paymentLink: string }>("/payments/create-link", {
        method: "POST",
        body: JSON.stringify({ bookingId: booking.id }),
      });
      showToast(`Payment link ready: ${pmt.paymentLink}`);
      router.refresh();
    });

  const markPaid = () =>
    doAction("paid", async () => {
      const pending = booking.payments.find((p) => p.status === "PENDING");
      if (pending) {
        await api(`/payments/${pending.id}`, {
          method: "PATCH",
          body: JSON.stringify({ status: "PAID", method: "Manual" }),
        });
      }
      const updated = await api<SerializedBooking>(`/bookings/${booking.id}`, {
        method: "PATCH",
        body: JSON.stringify({ paymentStatus: "PAID", bookingStatus: "CONFIRMED" }),
      });
      setBooking(updated);
      setForm((f) => ({ ...f, paymentStatus: "PAID", bookingStatus: "CONFIRMED" }));
      showToast("Booking marked as paid.");
      router.refresh();
    });

  const generateReceipt = () =>
    doAction("receipt", async () => {
      const receipt = await api<{ id: string }>("/receipts/generate", {
        method: "POST",
        body: JSON.stringify({ bookingId: booking.id }),
      });
      router.push(`/receipts/${receipt.id}`);
    });

  const cancelBooking = () =>
    doAction("cancel", async () => {
      if (!confirm("Cancel this booking? This cannot be undone.")) return;
      const updated = await api<SerializedBooking>(`/bookings/${booking.id}`, {
        method: "PATCH",
        body: JSON.stringify({ bookingStatus: "CANCELLED" }),
      });
      setBooking(updated);
      setForm((f) => ({ ...f, bookingStatus: "CANCELLED" }));
      showToast("Booking cancelled.");
      router.refresh();
    });

  const isCancelled = form.bookingStatus === "CANCELLED";
  const nights = nightsBetween(form.checkIn, form.checkOut);

  return (
    <div className="relative grid gap-6 lg:grid-cols-3">
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 max-w-sm rounded-lg px-4 py-3 text-sm font-semibold shadow-xl ${
            toast.ok ? "bg-primary text-white" : "bg-danger text-white"
          }`}
        >
          {toast.msg}
        </div>
      )}

      {/* Left — forms */}
      <div className="space-y-5 lg:col-span-2">
        <Card>
          <CardTitle className="mb-4">Guest Details</CardTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="ba-name">Full Name</Label>
              <Input id="ba-name" value={form.guestName} onChange={(e) => u("guestName", e.target.value)} />
            </div>
            <div>
              <Label htmlFor="ba-phone">Phone</Label>
              <Input id="ba-phone" value={form.guestPhone} onChange={(e) => u("guestPhone", e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="ba-email">Email</Label>
              <Input id="ba-email" type="email" value={form.guestEmail} onChange={(e) => u("guestEmail", e.target.value)} placeholder="Optional" />
            </div>
          </div>
        </Card>

        <Card>
          <CardTitle className="mb-4">Stay Details</CardTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="ba-cin">Check-in</Label>
              <Input id="ba-cin" type="date" value={form.checkIn} onChange={(e) => u("checkIn", e.target.value)} />
            </div>
            <div>
              <Label htmlFor="ba-cout">Check-out</Label>
              <Input id="ba-cout" type="date" value={form.checkOut} onChange={(e) => u("checkOut", e.target.value)} />
            </div>
            <div>
              <Label htmlFor="ba-guests">Guests</Label>
              <Input id="ba-guests" type="number" min={1} value={form.guests} onChange={(e) => u("guests", e.target.value)} />
            </div>
            <div>
              <Label htmlFor="ba-source">Source</Label>
              <Select id="ba-source" value={form.source} onChange={(e) => u("source", e.target.value)}>
                {["MANUAL", "WHATSAPP", "CALL", "WALK_IN", "OTA"].map((s) => (
                  <option key={s} value={s}>{prettyStatus(s)}</option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="ba-amount">Amount (₹)</Label>
              <Input id="ba-amount" type="number" min={0} value={form.amount} onChange={(e) => u("amount", e.target.value)} />
            </div>
            <div>
              <Label htmlFor="ba-bstatus">Booking Status</Label>
              <Select id="ba-bstatus" value={form.bookingStatus} onChange={(e) => u("bookingStatus", e.target.value)}>
                {["DRAFT", "PENDING_PAYMENT", "CONFIRMED", "CANCELLED", "COMPLETED"].map((s) => (
                  <option key={s} value={s}>{prettyStatus(s)}</option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="ba-pstatus">Payment Status</Label>
              <Select id="ba-pstatus" value={form.paymentStatus} onChange={(e) => u("paymentStatus", e.target.value)}>
                {["PENDING", "PAID", "FAILED", "EXPIRED", "REFUNDED"].map((s) => (
                  <option key={s} value={s}>{prettyStatus(s)}</option>
                ))}
              </Select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="ba-notes">Special Notes</Label>
              <Textarea id="ba-notes" value={form.specialNotes} onChange={(e) => u("specialNotes", e.target.value)} />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <Button onClick={handleSave} disabled={saving}>
              {saving ? "Saving…" : "Save Changes"}
            </Button>
          </div>
        </Card>

        <Card className="p-0 overflow-x-auto">
          <div className="border-b border-border px-5 py-4">
            <CardTitle>Booking Items</CardTitle>
          </div>
          <table className="w-full min-w-[500px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-muted">
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">Type</th>
                <th className="px-5 py-3 text-right font-medium">Nights</th>
                <th className="px-5 py-3 text-right font-medium">Unit Price</th>
                <th className="px-5 py-3 text-right font-medium">Total</th>
              </tr>
            </thead>
            <tbody>
              {booking.items.map((item) => (
                <tr key={item.id} className="border-b border-border/60">
                  <td className="px-5 py-3 font-medium">{item.product.name}</td>
                  <td className="px-5 py-3 text-muted">{prettyStatus(item.product.type)}</td>
                  <td className="px-5 py-3 text-right">{item.nights}</td>
                  <td className="px-5 py-3 text-right">{formatINR(item.unitPrice)}</td>
                  <td className="px-5 py-3 text-right font-semibold">
                    {formatINR(item.unitPrice * item.nights * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={4} className="px-5 py-3 text-right text-sm font-semibold text-muted">Total</td>
                <td className="px-5 py-3 text-right text-base font-bold text-primary">{formatINR(booking.amount)}</td>
              </tr>
            </tfoot>
          </table>
        </Card>
      </div>

      {/* Right — summary + actions */}
      <div className="space-y-4">
        <Card>
          <CardTitle className="mb-3">Summary</CardTitle>
          <dl className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-muted">Code</dt>
              <dd className="font-mono font-semibold">{booking.bookingCode}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted">Nights</dt>
              <dd className="font-semibold">{nights}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted">Amount</dt>
              <dd className="font-semibold text-primary">{formatINR(booking.amount)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted">Check-in</dt>
              <dd>{formatDate(form.checkIn)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted">Check-out</dt>
              <dd>{formatDate(form.checkOut)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted">Booking</dt>
              <dd><StatusChip label={prettyStatus(booking.bookingStatus)} tone={bookingStatusTone(booking.bookingStatus)} /></dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted">Payment</dt>
              <dd><StatusChip label={prettyStatus(booking.paymentStatus)} tone={bookingStatusTone(booking.paymentStatus)} /></dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted">Confirmation</dt>
              <dd><StatusChip label={booking.confirmationSent ? "Sent" : "Not sent"} tone={booking.confirmationSent ? "success" : "warning"} /></dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted">Created</dt>
              <dd className="text-xs">{formatDateTime(booking.createdAt)}</dd>
            </div>
          </dl>
        </Card>

        {booking.payments.length > 0 && (
          <Card>
            <CardTitle className="mb-3">Payments</CardTitle>
            <ul className="space-y-2.5">
              {booking.payments.map((p) => (
                <li key={p.id} className="flex items-start justify-between text-sm">
                  <div>
                    <div className="font-semibold">{formatINR(p.amount)}</div>
                    <div className="text-xs text-muted">{p.method ?? "—"}</div>
                    {p.paidAt && <div className="text-xs text-muted">{formatDate(p.paidAt)}</div>}
                  </div>
                  <div className="text-right">
                    <StatusChip label={prettyStatus(p.status)} tone={bookingStatusTone(p.status)} />
                    {p.paymentLink && (
                      <a href={p.paymentLink} target="_blank" rel="noopener noreferrer" className="mt-1 block text-xs text-primary underline">
                        Payment link ↗
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {booking.receipts.length > 0 && (
          <Card>
            <CardTitle className="mb-3">Receipts</CardTitle>
            <ul className="space-y-1.5">
              {booking.receipts.map((r) => (
                <li key={r.id} className="flex items-center justify-between text-sm">
                  <span className="font-mono text-xs text-muted">{r.receiptCode}</span>
                  <a href={`/receipts/${r.id}`} className="text-sm font-medium text-primary underline">
                    View →
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        )}

        <Card>
          <CardTitle className="mb-3">Actions</CardTitle>
          <div className="space-y-2">
            {!booking.confirmationSent && !isCancelled && (
              <Button className="w-full justify-start" variant="primary" onClick={sendConfirmation} disabled={actionLoading === "confirm"}>
                {actionLoading === "confirm" ? "Sending…" : "Send Confirmation"}
              </Button>
            )}
            {booking.paymentStatus !== "PAID" && !isCancelled && (
              <>
                <Button className="w-full justify-start" variant="accent" onClick={createPaymentLink} disabled={actionLoading === "paylink"}>
                  {actionLoading === "paylink" ? "Creating…" : "Create Payment Link"}
                </Button>
                <Button className="w-full justify-start" variant="outline" onClick={markPaid} disabled={actionLoading === "paid"}>
                  {actionLoading === "paid" ? "Updating…" : "Mark as Paid"}
                </Button>
              </>
            )}
            <Button className="w-full justify-start" variant="outline" onClick={generateReceipt} disabled={actionLoading === "receipt"}>
              {actionLoading === "receipt" ? "Generating…" : "Generate Receipt"}
            </Button>
            {!isCancelled && (
              <Button className="w-full justify-start" variant="danger" onClick={cancelBooking} disabled={actionLoading === "cancel"}>
                {actionLoading === "cancel" ? "Cancelling…" : "Cancel Booking"}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
