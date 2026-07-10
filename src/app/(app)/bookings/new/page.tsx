"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { api } from "@/lib/client-api";
import { ArrowLeft } from "lucide-react";

type Product = { id: string; name: string; type: string; basePrice: number; status: string };

export default function NewBookingPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    guestName: "",
    guestPhone: "",
    guestEmail: "",
    source: "MANUAL",
    productId: "",
    addonIds: [] as string[],
    checkIn: "",
    checkOut: "",
    guests: "2",
    specialNotes: "",
    bookingStatus: "PENDING_PAYMENT",
    paymentStatus: "PENDING",
  });

  useEffect(() => {
    api<Product[]>("/products").then(setProducts).catch(() => {});
  }, []);

  const rooms = products.filter((p) => p.type === "ROOM" && p.status === "ACTIVE");
  const addons = products.filter((p) => p.type !== "ROOM" && p.status === "ACTIVE");

  const u = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const toggleAddon = (id: string) =>
    setForm((f) => ({
      ...f,
      addonIds: f.addonIds.includes(id)
        ? f.addonIds.filter((a) => a !== id)
        : [...f.addonIds, id],
    }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const booking = await api<{ id: string }>("/bookings", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          guests: Number(form.guests),
          guestEmail: form.guestEmail || null,
          specialNotes: form.specialNotes || null,
        }),
      });
      router.push(`/bookings/${booking.id}`);
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create booking");
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/bookings">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">New Booking</h1>
          <p className="text-sm text-muted">Fill in guest and stay details to create a booking.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">{error}</div>
        )}

        <Card>
          <CardTitle className="mb-4">Guest Information</CardTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="guestName">Full Name *</Label>
              <Input
                id="guestName"
                value={form.guestName}
                onChange={(e) => u("guestName", e.target.value)}
                placeholder="Rajesh Kumar"
                required
              />
            </div>
            <div>
              <Label htmlFor="guestPhone">Phone *</Label>
              <Input
                id="guestPhone"
                type="tel"
                value={form.guestPhone}
                onChange={(e) => u("guestPhone", e.target.value)}
                placeholder="+91 98765 43210"
                required
              />
            </div>
            <div>
              <Label htmlFor="guestEmail">Email</Label>
              <Input
                id="guestEmail"
                type="email"
                value={form.guestEmail}
                onChange={(e) => u("guestEmail", e.target.value)}
                placeholder="rajesh@example.com"
              />
            </div>
            <div>
              <Label htmlFor="source">Booking Source</Label>
              <Select id="source" value={form.source} onChange={(e) => u("source", e.target.value)}>
                <option value="MANUAL">Manual</option>
                <option value="WHATSAPP">WhatsApp</option>
                <option value="CALL">Phone Call</option>
                <option value="WALK_IN">Walk-in</option>
                <option value="OTA">OTA</option>
              </Select>
            </div>
          </div>
        </Card>

        <Card>
          <CardTitle className="mb-4">Stay Details</CardTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="productId">Room / Product *</Label>
              <Select
                id="productId"
                value={form.productId}
                onChange={(e) => u("productId", e.target.value)}
                required
              >
                <option value="">Select room…</option>
                {rooms.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — ₹{p.basePrice.toLocaleString("en-IN")}/night
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="guests">Guests</Label>
              <Input
                id="guests"
                type="number"
                min={1}
                value={form.guests}
                onChange={(e) => u("guests", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="checkIn">Check-in *</Label>
              <Input
                id="checkIn"
                type="date"
                value={form.checkIn}
                onChange={(e) => u("checkIn", e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="checkOut">Check-out *</Label>
              <Input
                id="checkOut"
                type="date"
                value={form.checkOut}
                onChange={(e) => u("checkOut", e.target.value)}
                required
              />
            </div>
          </div>

          {addons.length > 0 && (
            <div className="mt-4">
              <Label>Add-ons</Label>
              <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
                {addons.map((a) => (
                  <label
                    key={a.id}
                    className="flex cursor-pointer items-center gap-2.5 rounded-md border border-border px-3 py-2 text-sm hover:bg-surface-muted"
                  >
                    <input
                      type="checkbox"
                      className="accent-primary"
                      checked={form.addonIds.includes(a.id)}
                      onChange={() => toggleAddon(a.id)}
                    />
                    <span className="flex-1">{a.name}</span>
                    <span className="text-muted">₹{a.basePrice.toLocaleString("en-IN")}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </Card>

        <Card>
          <CardTitle className="mb-4">Status & Notes</CardTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="bookingStatus">Booking Status</Label>
              <Select
                id="bookingStatus"
                value={form.bookingStatus}
                onChange={(e) => u("bookingStatus", e.target.value)}
              >
                <option value="DRAFT">Draft</option>
                <option value="PENDING_PAYMENT">Pending Payment</option>
                <option value="CONFIRMED">Confirmed</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="paymentStatus">Payment Status</Label>
              <Select
                id="paymentStatus"
                value={form.paymentStatus}
                onChange={(e) => u("paymentStatus", e.target.value)}
              >
                <option value="PENDING">Pending</option>
                <option value="PAID">Paid</option>
              </Select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="specialNotes">Special Notes</Label>
              <Textarea
                id="specialNotes"
                value={form.specialNotes}
                onChange={(e) => u("specialNotes", e.target.value)}
                placeholder="Any special requests or internal notes…"
              />
            </div>
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <Link href="/bookings">
            <Button type="button" variant="outline">Cancel</Button>
          </Link>
          <Button type="submit" disabled={saving}>
            {saving ? "Creating…" : "Create Booking"}
          </Button>
        </div>
      </form>
    </div>
  );
}
