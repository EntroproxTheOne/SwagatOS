"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { StatusChip } from "@/components/ui/status-chip";
import { PageSkeleton } from "@/components/ui/skeleton";
import { api } from "@/lib/client-api";
import { CheckCircle2, XCircle } from "lucide-react";

type HotelUser = { id: string; name: string; email: string; role: string; phone: string | null };
type Hotel = {
  id: string;
  name: string;
  location: string | null;
  contactNumber: string | null;
  email: string | null;
  autoConfirmation: boolean;
  defaultCheckIn: string;
  defaultCheckOut: string;
  paymentProvider: string;
  paymentConnected: boolean;
  notes: string | null;
  users: HotelUser[];
};

export default function SettingsPage() {
  const router = useRouter();
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  const [form, setForm] = useState({
    name: "",
    location: "",
    contactNumber: "",
    email: "",
    defaultCheckIn: "14:00",
    defaultCheckOut: "11:00",
    notes: "",
    autoConfirmation: true,
  });

  useEffect(() => {
    api<Hotel>("/hotel").then((h) => {
      setHotel(h);
      setForm({
        name: h.name,
        location: h.location ?? "",
        contactNumber: h.contactNumber ?? "",
        email: h.email ?? "",
        defaultCheckIn: h.defaultCheckIn,
        defaultCheckOut: h.defaultCheckOut,
        notes: h.notes ?? "",
        autoConfirmation: h.autoConfirmation,
      });
    });
  }, []);

  const u = (k: string, v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  const showToast = (msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await api<Hotel>("/hotel", {
        method: "PATCH",
        body: JSON.stringify({
          ...form,
          location: form.location || null,
          contactNumber: form.contactNumber || null,
          email: form.email || null,
          notes: form.notes || null,
        }),
      });
      setHotel(updated);
      showToast("Settings saved successfully.");
      router.refresh();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Save failed", false);
    } finally {
      setSaving(false);
    }
  };

  if (!hotel) {
    return <PageSkeleton rows={5} />;
  }

  return (
    <div className="space-y-6">
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 rounded-lg px-4 py-3 text-sm font-semibold shadow-xl ${
            toast.ok ? "bg-primary text-white" : "bg-danger text-white"
          }`}
        >
          {toast.msg}
        </div>
      )}

      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted">Configure your hotel profile and preferences.</p>
      </div>

      <form onSubmit={handleSave} className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <Card>
            <CardTitle className="mb-4">Hotel Profile</CardTitle>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="s-name">Hotel Name</Label>
                <Input id="s-name" value={form.name} onChange={(e) => u("name", e.target.value)} required />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="s-location">Location</Label>
                <Input id="s-location" value={form.location} onChange={(e) => u("location", e.target.value)} placeholder="e.g. Colaba, Mumbai" />
              </div>
              <div>
                <Label htmlFor="s-phone">Contact Number</Label>
                <Input id="s-phone" type="tel" value={form.contactNumber} onChange={(e) => u("contactNumber", e.target.value)} placeholder="+91 22 1234 5678" />
              </div>
              <div>
                <Label htmlFor="s-email">Email</Label>
                <Input id="s-email" type="email" value={form.email} onChange={(e) => u("email", e.target.value)} placeholder="info@hotel.com" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="s-notes">Internal Notes</Label>
                <Textarea id="s-notes" value={form.notes} onChange={(e) => u("notes", e.target.value)} placeholder="Notes visible to your team…" />
              </div>
            </div>
          </Card>

          <Card>
            <CardTitle className="mb-4">Booking Preferences</CardTitle>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="s-cin">Default Check-in Time</Label>
                <Input id="s-cin" type="time" value={form.defaultCheckIn} onChange={(e) => u("defaultCheckIn", e.target.value)} />
              </div>
              <div>
                <Label htmlFor="s-cout">Default Check-out Time</Label>
                <Input id="s-cout" type="time" value={form.defaultCheckOut} onChange={(e) => u("defaultCheckOut", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border p-4 hover:bg-surface-muted">
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-primary"
                    checked={form.autoConfirmation}
                    onChange={(e) => u("autoConfirmation", e.target.checked)}
                  />
                  <div>
                    <div className="text-sm font-semibold text-foreground">Auto-confirm bookings</div>
                    <div className="text-xs text-muted">Automatically set status to Confirmed when payment is received.</div>
                  </div>
                </label>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardTitle className="mb-4">Payment Integration</CardTitle>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold">{hotel.paymentProvider}</div>
                  <div className="text-xs text-muted">Payment gateway</div>
                </div>
                <div className="flex items-center gap-1.5">
                  {hotel.paymentConnected ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      <StatusChip label="Connected" tone="success" />
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-danger" />
                      <StatusChip label="Disconnected" tone="danger" />
                    </>
                  )}
                </div>
              </div>
              <p className="text-xs text-muted">
                {hotel.paymentConnected
                  ? "Your payment gateway is active and accepting payments."
                  : "Connect your Razorpay account to enable payment links."}
              </p>
            </div>
          </Card>

          <Card>
            <CardTitle className="mb-4">Team</CardTitle>
            {hotel.users.length === 0 ? (
              <CardDescription>No team members yet.</CardDescription>
            ) : (
              <ul className="space-y-3">
                {hotel.users.map((u) => (
                  <li key={u.id} className="flex items-center justify-between text-sm">
                    <div>
                      <div className="font-semibold">{u.name}</div>
                      <div className="text-xs text-muted">{u.email}</div>
                      {u.phone && <div className="text-xs text-muted">{u.phone}</div>}
                    </div>
                    <StatusChip label={u.role} tone="primary" />
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <div className="flex justify-end">
            <Button type="submit" disabled={saving}>
              {saving ? "Saving…" : "Save Settings"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
