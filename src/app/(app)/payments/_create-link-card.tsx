"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/input";
import { api } from "@/lib/client-api";
import { formatINR } from "@/lib/utils";
import { Link2 } from "lucide-react";

type PendingBooking = { id: string; bookingCode: string; guestName: string; amount: number };

export function CreatePaymentLinkCard() {
  const router = useRouter();
  const [bookings, setBookings] = useState<PendingBooking[]>([]);
  const [selected, setSelected] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ paymentLink: string } | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<PendingBooking[]>("/bookings")
      .then((all) => {
        const pending = (all as Array<PendingBooking & { paymentStatus: string; bookingStatus: string }>).filter(
          (b) => b.paymentStatus === "PENDING" && b.bookingStatus !== "CANCELLED"
        );
        setBookings(pending);
        if (pending.length) setSelected(pending[0].id);
      })
      .catch(() => {});
  }, []);

  const handleCreate = async () => {
    if (!selected) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const pmt = await api<{ paymentLink: string }>("/payments/create-link", {
        method: "POST",
        body: JSON.stringify({ bookingId: selected }),
      });
      setResult(pmt);
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed");
    } finally {
      setLoading(false);
    }
  };

  if (!bookings.length) return null;

  const sel = bookings.find((b) => b.id === selected);

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Select className="flex-1" value={selected} onChange={(e) => setSelected(e.target.value)}>
          {bookings.map((b) => (
            <option key={b.id} value={b.id}>
              {b.guestName} · {b.bookingCode} · {formatINR(b.amount)}
            </option>
          ))}
        </Select>
        <Button onClick={handleCreate} disabled={loading || !selected} variant="accent">
          <Link2 className="h-4 w-4" />
          {loading ? "Creating…" : "Create Link"}
        </Button>
      </div>
      {sel && (
        <p className="text-xs text-muted">
          Will generate a payment link for <strong>{sel.guestName}</strong> — {formatINR(sel.amount)}
        </p>
      )}
      {result?.paymentLink && (
        <div className="rounded-md border border-border bg-surface-muted p-3 text-sm">
          <span className="font-semibold text-primary">Link created: </span>
          <a href={result.paymentLink} target="_blank" rel="noopener noreferrer" className="break-all text-primary underline">
            {result.paymentLink}
          </a>
        </div>
      )}
      {error && <p className="text-sm text-danger">{error}</p>}
    </div>
  );
}
