"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { StatusChip, bookingStatusTone, prettyStatus } from "@/components/ui/status-chip";
import { formatINR, formatDate } from "@/lib/utils";
import { api } from "@/lib/client-api";
import { X, CalendarRange, BarChart2, PlusCircle } from "lucide-react";

type InventoryDay = {
  id: string;
  productId: string;
  date: string;
  available: number;
  rate: number;
  status: string;
};

type Room = {
  id: string;
  name: string;
  type: string;
  basePrice: number;
  quantity: number;
  inventoryDays: InventoryDay[];
};

type AvailabilityResponse = {
  from: string;
  to: string;
  rooms: Room[];
};

type DrawerState = {
  room: Room;
  day: InventoryDay | null;
  date: string;
} | null;

function getDateRange(from: string, days: number): string[] {
  const dates: string[] = [];
  const start = new Date(from);
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
}

function shortDate(iso: string): string {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" }).format(d);
}

function dayOfWeek(iso: string): string {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("en-IN", { weekday: "short" }).format(d);
}

export default function InventoryPage() {
  const router = useRouter();
  const [days, setDays] = useState(7);
  const [data, setData] = useState<AvailabilityResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);
  const [drawer, setDrawer] = useState<DrawerState>(null);
  const [drawerForm, setDrawerForm] = useState({ available: "", rate: "", status: "AVAILABLE" });
  const [drawerSaving, setDrawerSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  const showToast = (msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    let alive = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    api<AvailabilityResponse>(`/inventory/availability?days=${days}`)
      .then((d) => { if (alive) setData(d); })
      .catch(() => { if (alive) showToast("Failed to load inventory", false); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [days, refreshKey]);

  const fetchData = () => setRefreshKey((n) => n + 1);

  const openDrawer = (room: Room, date: string) => {
    const day = room.inventoryDays.find((d) => d.date.slice(0, 10) === date) ?? null;
    setDrawer({ room, day, date });
    setDrawerForm({
      available: String(day?.available ?? room.quantity),
      rate: String(day?.rate ?? room.basePrice),
      status: day?.status ?? "AVAILABLE",
    });
  };

  const handleSave = async () => {
    if (!drawer) return;
    setDrawerSaving(true);
    try {
      await api("/inventory/rate", {
        method: "PATCH",
        body: JSON.stringify({
          productId: drawer.room.id,
          date: drawer.date,
          rate: Number(drawerForm.rate),
          available: Number(drawerForm.available),
          status: drawerForm.status,
        }),
      });
      showToast("Rate updated.");
      setDrawer(null);
      fetchData();
      router.refresh();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Save failed", false);
    } finally {
      setDrawerSaving(false);
    }
  };

  const handleBlock = async () => {
    if (!drawer) return;
    setDrawerSaving(true);
    try {
      await api("/inventory/block", {
        method: "POST",
        body: JSON.stringify({
          productId: drawer.room.id,
          date: drawer.date,
          available: 0,
        }),
      });
      showToast("Room blocked.");
      setDrawer(null);
      fetchData();
      router.refresh();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Block failed", false);
    } finally {
      setDrawerSaving(false);
    }
  };

  const dates = data ? getDateRange(data.from, days) : [];

  const cellBg = (status: string) => {
    switch (status) {
      case "AVAILABLE": return "bg-[#e7f6ee] hover:bg-[#d1eed9]";
      case "LOW": return "bg-[#fff2d8] hover:bg-[#ffe8b5]";
      case "SOLD_OUT": return "bg-[#fde7e7] hover:bg-[#f9cece]";
      case "BLOCKED": return "bg-[#ecebea] hover:bg-[#dddbd8]";
      case "CLOSED": return "bg-[#ecebea] hover:bg-[#dddbd8]";
      default: return "bg-surface hover:bg-surface-muted";
    }
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 rounded-lg px-4 py-3 text-sm font-semibold shadow-xl ${toast.ok ? "bg-primary text-white" : "bg-danger text-white"}`}>
          {toast.msg}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Inventory & Rates</h1>
          <p className="text-sm text-muted">Tap a cell to edit availability, rate, or block a date.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {/* Week/Month toggle */}
          <div className="flex rounded-lg border border-border bg-surface p-1">
            <button
              onClick={() => setDays(7)}
              className={`rounded-md px-4 py-1.5 text-sm font-semibold transition ${days === 7 ? "bg-primary text-white" : "text-muted hover:bg-surface-muted"}`}
            >
              <CalendarRange className="mr-1.5 inline h-4 w-4" />7 Days
            </button>
            <button
              onClick={() => setDays(30)}
              className={`rounded-md px-4 py-1.5 text-sm font-semibold transition ${days === 30 ? "bg-primary text-white" : "text-muted hover:bg-surface-muted"}`}
            >
              <BarChart2 className="mr-1.5 inline h-4 w-4" />30 Days
            </button>
          </div>
          <Link href="/bookings/new">
            <Button variant="outline">
              <PlusCircle className="h-4 w-4" /> Add Offline Booking
            </Button>
          </Link>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 text-xs">
        {[
          { status: "AVAILABLE", label: "Available" },
          { status: "LOW", label: "Low" },
          { status: "SOLD_OUT", label: "Sold Out" },
          { status: "BLOCKED", label: "Blocked" },
        ].map((s) => (
          <div key={s.status} className="flex items-center gap-1.5">
            <div className={`h-3 w-3 rounded ${cellBg(s.status).split(" ")[0]}`} />
            <span className="text-muted">{s.label}</span>
          </div>
        ))}
      </div>

      {loading ? (
        <Card className="py-16 text-center text-sm text-muted">Loading inventory…</Card>
      ) : !data || data.rooms.length === 0 ? (
        <Card className="py-16 text-center text-sm text-muted">
          No room products found. Add rooms in{" "}
          <a href="/products" className="text-primary underline">Products</a>.
        </Card>
      ) : (
        <Card className="overflow-x-auto p-0">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="w-40 shrink-0 border-r border-border px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted">
                  Room
                </th>
                {dates.map((d) => (
                  <th key={d} className="min-w-[80px] px-2 py-3 text-center">
                    <div className="text-xs font-bold text-foreground">{shortDate(d)}</div>
                    <div className="text-[10px] text-muted">{dayOfWeek(d)}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rooms.map((room) => (
                <tr key={room.id} className="border-b border-border">
                  <td className="border-r border-border px-4 py-3">
                    <div className="font-semibold text-foreground">{room.name}</div>
                    <div className="text-xs text-muted">Base: {formatINR(room.basePrice)}</div>
                  </td>
                  {dates.map((date) => {
                    const day = room.inventoryDays.find((d) => d.date.slice(0, 10) === date);
                    const status = day?.status ?? "AVAILABLE";
                    const avail = day?.available ?? room.quantity;
                    const rate = day?.rate ?? room.basePrice;
                    return (
                      <td
                        key={date}
                        className={`cursor-pointer px-2 py-2 text-center transition ${cellBg(status)}`}
                        onClick={() => openDrawer(room, date)}
                      >
                        <div className="text-xs font-bold text-foreground">{avail}</div>
                        <div className="text-[10px] text-muted">₹{(rate / 100 >= 10 ? Math.round(rate / 100) + "h" : rate).toLocaleString("en-IN")}</div>
                        {status !== "AVAILABLE" && (
                          <div className={`mt-0.5 text-[9px] font-semibold ${status === "BLOCKED" || status === "SOLD_OUT" ? "text-danger" : "text-warning"}`}>
                            {status.replace("_", " ")}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Right drawer */}
      {drawer && (
        <div className="fixed inset-0 z-40 flex">
          <div className="flex-1 bg-black/30" onClick={() => setDrawer(null)} />
          <div className="w-80 overflow-y-auto border-l border-border bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <div className="font-bold text-foreground">{drawer.room.name}</div>
                <div className="text-sm text-muted">{formatDate(drawer.date)}</div>
              </div>
              <button onClick={() => setDrawer(null)} className="rounded-md p-1.5 hover:bg-surface-muted">
                <X className="h-4 w-4 text-muted" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {drawer.day && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">Current status</span>
                  <StatusChip
                    label={prettyStatus(drawer.day.status)}
                    tone={bookingStatusTone(drawer.day.status)}
                  />
                </div>
              )}

              <div>
                <Label htmlFor="d-avail">Available Rooms</Label>
                <Input
                  id="d-avail"
                  type="number"
                  min={0}
                  max={drawer.room.quantity}
                  value={drawerForm.available}
                  onChange={(e) => setDrawerForm((f) => ({ ...f, available: e.target.value }))}
                />
                <p className="mt-1 text-xs text-muted">Total capacity: {drawer.room.quantity}</p>
              </div>

              <div>
                <Label htmlFor="d-rate">Rate (₹)</Label>
                <Input
                  id="d-rate"
                  type="number"
                  min={0}
                  value={drawerForm.rate}
                  onChange={(e) => setDrawerForm((f) => ({ ...f, rate: e.target.value }))}
                />
              </div>

              <div>
                <Label htmlFor="d-status">Status</Label>
                <Select
                  id="d-status"
                  value={drawerForm.status}
                  onChange={(e) => setDrawerForm((f) => ({ ...f, status: e.target.value }))}
                >
                  <option value="AVAILABLE">Available</option>
                  <option value="LOW">Low</option>
                  <option value="SOLD_OUT">Sold Out</option>
                  <option value="BLOCKED">Blocked</option>
                  <option value="CLOSED">Closed</option>
                </Select>
              </div>

              <div className="space-y-2 pt-2">
                <Button className="w-full" onClick={handleSave} disabled={drawerSaving}>
                  {drawerSaving ? "Saving…" : "Update Rate & Availability"}
                </Button>
                <Button className="w-full" variant="danger" onClick={handleBlock} disabled={drawerSaving}>
                  Block This Date
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
