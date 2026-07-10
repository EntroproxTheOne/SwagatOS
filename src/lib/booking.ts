import { differenceInCalendarDays, parseISO } from "date-fns";
import { prisma } from "@/lib/db";
import type { Booking, Hotel, Payment, Product } from "@prisma/client";

export function generateBookingCode() {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `BK-${n}`;
}

export function generateReceiptCode(bookingCode: string) {
  return `RCP-${bookingCode}`;
}

export function calcNights(checkIn: string | Date, checkOut: string | Date) {
  const a = typeof checkIn === "string" ? parseISO(checkIn) : checkIn;
  const b = typeof checkOut === "string" ? parseISO(checkOut) : checkOut;
  return Math.max(1, differenceInCalendarDays(b, a));
}

export async function reduceInventoryForBooking(
  productId: string,
  checkIn: Date,
  checkOut: Date,
  qty = 1
) {
  const nights = calcNights(checkIn, checkOut);
  for (let i = 0; i < nights; i++) {
    const date = new Date(checkIn);
    date.setUTCDate(date.getUTCDate() + i);
    const day = await prisma.inventoryDay.findUnique({
      where: { productId_date: { productId, date } },
    });
    if (!day) continue;
    const available = Math.max(0, day.available - qty);
    let status = day.status;
    if (available === 0) status = "SOLD_OUT";
    else if (available <= 2) status = "LOW";
    else if (status === "SOLD_OUT" || status === "LOW") status = "AVAILABLE";
    await prisma.inventoryDay.update({
      where: { id: day.id },
      data: { available, status },
    });
  }
}

export function buildReceiptHtml(opts: {
  hotel: Hotel;
  booking: Booking & { items: { product: Product; quantity: number; unitPrice: number; nights: number }[] };
  payment?: Payment | null;
}) {
  const { hotel, booking, payment } = opts;
  const nights = calcNights(booking.checkIn, booking.checkOut);
  const itemsHtml = booking.items
    .map(
      (item) =>
        `<tr><td>${item.product.name}</td><td>${item.quantity}</td><td>₹${item.unitPrice.toLocaleString("en-IN")}</td><td>₹${(item.unitPrice * item.quantity * (item.product.type === "ROOM" ? item.nights : 1)).toLocaleString("en-IN")}</td></tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"/><title>Receipt ${booking.bookingCode}</title>
<style>
  body{font-family:Inter,system-ui,sans-serif;color:#001e1d;padding:32px;background:#f7f4f1}
  .card{background:#fff;border:1px solid #d8d4cf;border-radius:16px;padding:28px;max-width:640px;margin:0 auto}
  h1{color:#004643;margin:0 0 8px;font-size:24px}
  .muted{color:#53625f;font-size:14px}
  table{width:100%;border-collapse:collapse;margin-top:20px}
  th,td{text-align:left;padding:10px 8px;border-bottom:1px solid #ecebea;font-size:14px}
  .total{font-size:18px;font-weight:700;color:#004643}
  .badge{display:inline-block;background:#e7f6ee;color:#176b4d;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:600}
</style></head><body>
<div class="card">
  <h1>${hotel.name}</h1>
  <p class="muted">${hotel.location ?? ""} · ${hotel.contactNumber ?? ""}</p>
  <p><strong>Receipt:</strong> ${generateReceiptCode(booking.bookingCode)} &nbsp; <span class="badge">${booking.paymentStatus}</span></p>
  <p><strong>Booking:</strong> ${booking.bookingCode}</p>
  <p><strong>Guest:</strong> ${booking.guestName} · ${booking.guestPhone}</p>
  <p><strong>Stay:</strong> ${new Date(booking.checkIn).toLocaleDateString("en-IN")} → ${new Date(booking.checkOut).toLocaleDateString("en-IN")} (${nights} night${nights > 1 ? "s" : ""})</p>
  <table>
    <thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
    <tbody>${itemsHtml}</tbody>
  </table>
  <p class="total" style="margin-top:20px">Total: ₹${booking.amount.toLocaleString("en-IN")}</p>
  <p class="muted">Payment: ${payment?.method ?? "—"} · ${payment?.status ?? booking.paymentStatus}</p>
  <p class="muted">Free cancellation up to 24 hours before check-in.</p>
</div></body></html>`;
}

export const guestTemplates = {
  en: {
    confirmation: (code: string, hotel: string) =>
      `Your booking ${code} at ${hotel} is confirmed. We look forward to welcoming you.`,
    paymentLink: (link: string) => `Please complete payment using this link: ${link}`,
    receipt: (code: string) => `Your receipt for booking ${code} is ready. Thank you for choosing us.`,
  },
  hi: {
    confirmation: (code: string, hotel: string) =>
      `आपकी बुकिंग ${code} (${hotel}) कन्फर्म हो गई है। हम आपका स्वागत करने के लिए उत्सुक हैं।`,
    paymentLink: (link: string) => `कृपया इस लिंक से भुगतान पूरा करें: ${link}`,
    receipt: (code: string) => `बुकिंग ${code} की रसीद तैयार है। हमें चुनने के लिए धन्यवाद।`,
  },
  mr: {
    confirmation: (code: string, hotel: string) =>
      `तुमची बुकिंग ${code} (${hotel}) कन्फर्म झाली आहे. आम्ही तुमचे स्वागत करण्यास उत्सुक आहोत.`,
    paymentLink: (link: string) => `कृपया या लिंकने पेमेंट पूर्ण करा: ${link}`,
    receipt: (code: string) => `बुकिंग ${code} ची पावती तयार आहे. आम्हाला निवडल्याबद्दल धन्यवाद.`,
  },
} as const;
