export const dynamic = "force-dynamic";

import Link from "next/link";
import { getDefaultHotel, prisma } from "@/lib/db";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { StatusChip, prettyStatus } from "@/components/ui/status-chip";
import { formatINR, formatDate } from "@/lib/utils";
import { BedDouble, Package, Puzzle } from "lucide-react";
import { AddProductModal } from "./_add-product-modal";

export default async function ProductsPage() {
  const hotel = await getDefaultHotel();

  const [products, bookings] = await Promise.all([
    prisma.product.findMany({
      where: { hotelId: hotel.id },
      orderBy: [{ type: "asc" }, { name: "asc" }],
    }),
    prisma.booking.findMany({
      where: { hotelId: hotel.id },
      include: { items: true },
    }),
  ]);

  const active = products.filter((p) => p.status === "ACTIVE").length;
  const roomTypes = products.filter((p) => p.type === "ROOM").length;
  const addons = products.filter((p) => p.type !== "ROOM").length;

  const topSelling = products
    .map((p) => ({
      ...p,
      bookingCount: bookings.filter((b) => b.items.some((i) => i.productId === p.id)).length,
    }))
    .sort((a, b) => b.bookingCount - a.bookingCount)
    .slice(0, 5);

  const maxCount = Math.max(...topSelling.map((p) => p.bookingCount), 1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Products</h1>
          <p className="text-sm text-muted">Manage rooms, add-ons, and services for {hotel.name}.</p>
        </div>
        <AddProductModal />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Active Products", value: active, icon: Package },
          { label: "Room Types", value: roomTypes, icon: BedDouble },
          { label: "Add-ons & Services", value: addons, icon: Puzzle },
        ].map((s) => (
          <Card key={s.label} className="flex items-start justify-between">
            <div>
              <CardDescription>{s.label}</CardDescription>
              <div className="mt-2 text-3xl font-bold text-primary">{s.value}</div>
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
              <CardTitle>All Products</CardTitle>
            </div>
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-border text-muted">
                  <th className="px-5 py-3 font-medium">Name</th>
                  <th className="px-5 py-3 font-medium">Type</th>
                  <th className="px-5 py-3 font-medium">Price</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Last Updated</th>
                  <th className="px-5 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-border/60 hover:bg-surface-muted/50">
                    <td className="px-5 py-3">
                      <div className="font-semibold text-foreground">{p.name}</div>
                      {p.description && (
                        <div className="mt-0.5 max-w-xs truncate text-xs text-muted">{p.description}</div>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <span className="rounded-md bg-surface-muted px-2 py-1 text-xs font-semibold text-muted">
                        {p.type}
                      </span>
                    </td>
                    <td className="px-5 py-3 font-semibold">{formatINR(p.basePrice)}</td>
                    <td className="px-5 py-3">
                      <StatusChip
                        label={prettyStatus(p.status)}
                        tone={
                          p.status === "ACTIVE"
                            ? "success"
                            : p.status === "DRAFT"
                            ? "warning"
                            : "neutral"
                        }
                      />
                    </td>
                    <td className="px-5 py-3 text-xs text-muted">{formatDate(p.updatedAt)}</td>
                    <td className="px-5 py-3">
                      <Link
                        href={`/products/${p.id}/edit`}
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-8 text-center text-sm text-muted">
                      No products yet. Add your first room or add-on.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </Card>
        </div>

        <Card>
          <CardTitle className="mb-4">Top Selling</CardTitle>
          {topSelling.length === 0 ? (
            <p className="text-sm text-muted">No bookings yet.</p>
          ) : (
            <ul className="space-y-4">
              {topSelling.map((p, i) => (
                <li key={p.id}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-medium">
                      {i + 1}. {p.name}
                    </span>
                    <span className="text-muted">{p.bookingCount} bookings</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-surface-muted">
                    <div
                      className="h-1.5 rounded-full bg-accent"
                      style={{ width: `${(p.bookingCount / maxCount) * 100}%` }}
                    />
                  </div>
                  <div className="mt-1 text-xs text-muted">
                    {formatINR(p.basePrice)} · {p.type}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
