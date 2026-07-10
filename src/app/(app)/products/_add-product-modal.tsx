"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { api } from "@/lib/client-api";
import { Plus, X } from "lucide-react";

export function AddProductModal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    type: "ROOM",
    basePrice: "",
    quantity: "1",
    maxGuests: "",
    description: "",
    inclusions: "",
    status: "ACTIVE",
  });

  const u = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await api("/products", {
        method: "POST",
        body: JSON.stringify({
          name: form.name,
          type: form.type,
          basePrice: Number(form.basePrice),
          quantity: Number(form.quantity),
          maxGuests: form.maxGuests ? Number(form.maxGuests) : null,
          description: form.description || null,
          inclusions: form.inclusions || null,
          status: form.status,
        }),
      });
      setOpen(false);
      setForm({ name: "", type: "ROOM", basePrice: "", quantity: "1", maxGuests: "", description: "", inclusions: "", status: "ACTIVE" });
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create product");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="h-4 w-4" /> Add Product
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-xl border border-border bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="text-base font-bold text-foreground">New Product</h2>
              <button onClick={() => setOpen(false)} className="rounded-md p-1 hover:bg-surface-muted">
                <X className="h-4 w-4 text-muted" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              {error && <p className="rounded-md bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="p-name">Name</Label>
                  <Input id="p-name" value={form.name} onChange={(e) => u("name", e.target.value)} required />
                </div>
                <div>
                  <Label htmlFor="p-type">Type</Label>
                  <Select id="p-type" value={form.type} onChange={(e) => u("type", e.target.value)}>
                    <option value="ROOM">Room</option>
                    <option value="ADDON">Add-on</option>
                    <option value="SERVICE">Service</option>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="p-status">Status</Label>
                  <Select id="p-status" value={form.status} onChange={(e) => u("status", e.target.value)}>
                    <option value="ACTIVE">Active</option>
                    <option value="DRAFT">Draft</option>
                    <option value="ARCHIVED">Archived</option>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="p-price">Base Price (₹)</Label>
                  <Input id="p-price" type="number" min={0} value={form.basePrice} onChange={(e) => u("basePrice", e.target.value)} required />
                </div>
                <div>
                  <Label htmlFor="p-qty">Quantity</Label>
                  <Input id="p-qty" type="number" min={1} value={form.quantity} onChange={(e) => u("quantity", e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="p-maxg">Max Guests</Label>
                  <Input id="p-maxg" type="number" min={1} value={form.maxGuests} onChange={(e) => u("maxGuests", e.target.value)} placeholder="Optional" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="p-desc">Description</Label>
                  <Textarea id="p-desc" value={form.description} onChange={(e) => u("description", e.target.value)} />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="p-incl">Inclusions</Label>
                  <Input id="p-incl" value={form.inclusions} onChange={(e) => u("inclusions", e.target.value)} placeholder="e.g. Breakfast, Wi-Fi, Parking" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={saving}>{saving ? "Creating…" : "Create Product"}</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
