import { z } from "zod";

export const productTypeSchema = z.enum(["ROOM", "ADDON", "SERVICE"]);
export const productStatusSchema = z.enum(["ACTIVE", "DRAFT", "ARCHIVED"]);
export const bookingSourceSchema = z.enum(["WHATSAPP", "CALL", "WALK_IN", "OTA", "MANUAL"]);
export const bookingStatusSchema = z.enum(["DRAFT", "PENDING_PAYMENT", "CONFIRMED", "CANCELLED", "COMPLETED"]);
export const paymentStatusSchema = z.enum(["PENDING", "PAID", "FAILED", "EXPIRED", "REFUNDED"]);
export const inventoryStatusSchema = z.enum(["AVAILABLE", "LOW", "SOLD_OUT", "BLOCKED", "CLOSED"]);

export const createProductSchema = z.object({
  name: z.string().min(1),
  type: productTypeSchema,
  basePrice: z.number().int().nonnegative(),
  quantity: z.number().int().positive().default(1),
  maxGuests: z.number().int().positive().optional().nullable(),
  description: z.string().optional().nullable(),
  inclusions: z.string().optional().nullable(),
  status: productStatusSchema.default("ACTIVE"),
});

export const updateProductSchema = createProductSchema.partial();

export const createBookingSchema = z.object({
  guestName: z.string().min(1),
  guestPhone: z.string().min(8),
  guestEmail: z.string().email().optional().nullable(),
  source: bookingSourceSchema.default("MANUAL"),
  productId: z.string().min(1),
  addonIds: z.array(z.string()).default([]),
  checkIn: z.string(),
  checkOut: z.string(),
  guests: z.number().int().positive().default(2),
  amount: z.number().int().nonnegative().optional(),
  specialNotes: z.string().optional().nullable(),
  bookingStatus: bookingStatusSchema.optional(),
  paymentStatus: paymentStatusSchema.optional(),
});

export const updateBookingSchema = z.object({
  guestName: z.string().min(1).optional(),
  guestPhone: z.string().min(8).optional(),
  guestEmail: z.string().email().optional().nullable(),
  productId: z.string().optional(),
  addonIds: z.array(z.string()).optional(),
  checkIn: z.string().optional(),
  checkOut: z.string().optional(),
  guests: z.number().int().positive().optional(),
  amount: z.number().int().nonnegative().optional(),
  specialNotes: z.string().optional().nullable(),
  bookingStatus: bookingStatusSchema.optional(),
  paymentStatus: paymentStatusSchema.optional(),
  confirmationSent: z.boolean().optional(),
});

export const updateHotelSchema = z.object({
  name: z.string().min(1).optional(),
  location: z.string().optional().nullable(),
  contactNumber: z.string().optional().nullable(),
  email: z.string().email().optional().nullable(),
  autoConfirmation: z.boolean().optional(),
  defaultCheckIn: z.string().optional(),
  defaultCheckOut: z.string().optional(),
  notes: z.string().optional().nullable(),
});

export const inventoryBlockSchema = z.object({
  productId: z.string(),
  date: z.string(),
  available: z.number().int().nonnegative().optional(),
});

export const inventoryRateSchema = z.object({
  productId: z.string(),
  date: z.string(),
  rate: z.number().int().nonnegative(),
  available: z.number().int().nonnegative().optional(),
  status: inventoryStatusSchema.optional(),
});

export const createPaymentLinkSchema = z.object({
  bookingId: z.string(),
});

export const updatePaymentStatusSchema = z.object({
  status: paymentStatusSchema,
  method: z.string().optional(),
});

export const createKbSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
  language: z.string().default("en"),
  category: z.string().min(1),
  active: z.boolean().default(true),
});

export const updateKbSchema = createKbSchema.partial();

export const kbSearchSchema = z.object({
  query: z.string().min(1),
  language: z.string().optional(),
});

export const whatsappDemoMessageSchema = z.object({
  conversationId: z.string().optional(),
  guestPhone: z.string().optional(),
  guestName: z.string().optional(),
  message: z.string().min(1),
  language: z.string().optional(),
});
