import { addDays, parseISO, format } from "date-fns";
import { prisma, getDefaultHotel } from "@/lib/db";
import { calcNights, generateBookingCode, reduceInventoryForBooking } from "@/lib/booking";
import type { MessageRole } from "@prisma/client";

function detectLanguage(text: string, fallback = "en") {
  if (/[\u0900-\u097F]/.test(text)) {
    if (/आहे|काय|तुमची|कृपया/.test(text)) return "mr";
    return "hi";
  }
  return fallback;
}

async function searchKb(hotelId: string, query: string, language: string) {
  const items = await prisma.knowledgeBaseItem.findMany({
    where: { hotelId, active: true, OR: [{ language }, { language: "en" }] },
  });
  const q = query.toLowerCase();
  const scored = items
    .map((item) => {
      const hay = `${item.question} ${item.answer} ${item.category}`.toLowerCase();
      let score = 0;
      for (const word of q.split(/\s+/).filter((w) => w.length > 2)) {
        if (hay.includes(word)) score += 1;
      }
      if (hay.includes(q)) score += 3;
      return { item, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored[0]?.item ?? null;
}

function parseDates(message: string): { checkIn?: Date; checkOut?: Date } {
  const iso = message.match(/(\d{4}-\d{2}-\d{2}).*?(\d{4}-\d{2}-\d{2})/);
  if (iso) return { checkIn: parseISO(iso[1]), checkOut: parseISO(iso[2]) };

  const dmy = message.match(/(\d{1,2})[\/\-](\d{1,2}).*?(\d{1,2})[\/\-](\d{1,2})/);
  if (dmy) {
    const year = new Date().getFullYear();
    const checkIn = new Date(year, Number(dmy[2]) - 1, Number(dmy[1]));
    const checkOut = new Date(year, Number(dmy[4]) - 1, Number(dmy[3]));
    return { checkIn, checkOut };
  }

  if (/tomorrow/i.test(message)) {
    const checkIn = addDays(new Date(), 1);
    return { checkIn, checkOut: addDays(checkIn, 2) };
  }
  if (/weekend|this weekend/i.test(message)) {
    const now = new Date();
    const day = now.getDay();
    const toFri = (5 - day + 7) % 7 || 7;
    const checkIn = addDays(now, toFri);
    return { checkIn, checkOut: addDays(checkIn, 2) };
  }
  return {};
}

function parseGuests(message: string) {
  const m = message.match(/(\d+)\s*(adults?|guests?|people|persons?)/i);
  if (m) return Number(m[1]);
  if (/2 adults/i.test(message)) return 2;
  return undefined;
}

export async function handleWhatsAppDemoMessage(input: {
  conversationId?: string;
  guestPhone?: string;
  guestName?: string;
  message: string;
  language?: string;
}) {
  const hotel = await getDefaultHotel();
  const language = input.language || detectLanguage(input.message);

  let conversation = input.conversationId
    ? await prisma.whatsAppConversation.findUnique({
        where: { id: input.conversationId },
        include: { messages: { orderBy: { createdAt: "asc" } } },
      })
    : null;

  if (!conversation) {
    conversation = await prisma.whatsAppConversation.create({
      data: {
        hotelId: hotel.id,
        guestPhone: input.guestPhone || "+91 98860 12345",
        guestName: input.guestName || "Guest",
        language,
        stage: "enquiry",
      },
      include: { messages: { orderBy: { createdAt: "asc" } } },
    });
  }

  await prisma.whatsAppMessage.create({
    data: {
      conversationId: conversation.id,
      role: "GUEST" as MessageRole,
      content: input.message,
    },
  });

  const lower = input.message.toLowerCase();
  const replies: string[] = [];
  let stage = conversation.stage;
  let checkIn = conversation.checkIn;
  let checkOut = conversation.checkOut;
  let guests = conversation.guests;
  let selectedProductId = conversation.selectedProductId;
  let bookingId = conversation.bookingId;

  const parsed = parseDates(input.message);
  if (parsed.checkIn) checkIn = parsed.checkIn;
  if (parsed.checkOut) checkOut = parsed.checkOut;
  const g = parseGuests(input.message);
  if (g) guests = g;

  const kbHit = await searchKb(hotel.id, input.message, language);
  const isAvailability =
    /available|availability|room|book|booking|deluxe|premium|suite|family|rate|price|stay/i.test(
      input.message
    ) || Boolean(parsed.checkIn);

  if (kbHit && !isAvailability && stage === "enquiry") {
    replies.push(kbHit.answer);
    replies.push(
      language === "hi"
        ? "क्या आप कमरा बुक करना चाहेंगे? कृपया चेक-इन और चेक-आउट तारीख बताएं।"
        : language === "mr"
          ? "तुम्हाला रूम बुक करायची आहे का? कृपया चेक-इन आणि चेक-आउट तारीख सांगा."
          : "Would you like to book a room? Please share your check-in and check-out dates."
    );
  } else if (isAvailability || stage === "collecting_dates" || stage === "suggesting") {
    if (!checkIn || !checkOut) {
      stage = "collecting_dates";
      replies.push(
        language === "hi"
          ? "कृपया चेक-इन और चेक-आउट तारीख बताएं (उदाहरण: 24/05 to 26/05)। कितने मेहमान?"
          : "Please share check-in and check-out dates (e.g. 24/05 to 26/05) and number of guests."
      );
    } else {
      guests = guests || 2;
      const rooms = await prisma.product.findMany({
        where: { hotelId: hotel.id, type: "ROOM", status: "ACTIVE" },
        include: {
          inventoryDays: {
            where: { date: { gte: checkIn, lt: checkOut } },
          },
        },
      });

      const availableRooms = rooms
        .map((room) => {
          const minAvail = room.inventoryDays.length
            ? Math.min(...room.inventoryDays.map((d) => d.available))
            : room.quantity;
          const rate =
            room.inventoryDays[0]?.rate ??
            room.basePrice;
          return { room, minAvail, rate };
        })
        .filter((r) => r.minAvail > 0 && (!r.room.maxGuests || r.room.maxGuests >= (guests || 2)));

      if (!availableRooms.length) {
        replies.push("Sorry, no rooms are available for those dates. Please try different dates.");
        stage = "collecting_dates";
      } else {
        const pick = availableRooms.sort((a, b) => a.rate - b.rate)[0];
        selectedProductId = pick.room.id;
        const nights = calcNights(checkIn, checkOut);
        const total = pick.rate * nights;
        stage = "suggesting";
        replies.push(
          `We have ${pick.room.name} available for ${format(checkIn, "dd MMM")}–${format(checkOut, "dd MMM")} (${nights} nights) for ${guests} guests.\n\nRate: ₹${pick.rate.toLocaleString("en-IN")}/night\nTotal: ₹${total.toLocaleString("en-IN")} (incl. taxes estimate)\n${pick.room.inclusions ? pick.room.inclusions : ""}\n\nReply YES to confirm booking.`
        );
      }
    }
  }

  if (/^(yes|ok|confirm|book it|haan|होय|हां)/i.test(lower.trim()) && selectedProductId && checkIn && checkOut) {
    const product = await prisma.product.findUniqueOrThrow({ where: { id: selectedProductId } });
    const nights = calcNights(checkIn, checkOut);
    const inv = await prisma.inventoryDay.findFirst({
      where: { productId: product.id, date: checkIn },
    });
    const rate = inv?.rate ?? product.basePrice;
    const amount = rate * nights;
    const code = generateBookingCode();

    const booking = await prisma.booking.create({
      data: {
        bookingCode: code,
        hotelId: hotel.id,
        guestName: conversation.guestName || input.guestName || "Guest",
        guestPhone: conversation.guestPhone,
        source: "WHATSAPP",
        checkIn,
        checkOut,
        guests: guests || 2,
        amount,
        paymentStatus: "PENDING",
        bookingStatus: "PENDING_PAYMENT",
        conversationId: conversation.id,
        items: {
          create: [{ productId: product.id, quantity: 1, unitPrice: rate, nights }],
        },
      },
    });

    await reduceInventoryForBooking(product.id, checkIn, checkOut, 1);

    const paymentLink = `https://pay.swagatos.app/link/${code}`;
    await prisma.payment.create({
      data: {
        hotelId: hotel.id,
        bookingId: booking.id,
        amount,
        status: "PENDING",
        paymentLink,
        method: "UPI",
      },
    });

    bookingId = booking.id;
    stage = "payment_pending";
    replies.push(
      `Booking ${code} created for ${product.name}.\nTotal: ₹${amount.toLocaleString("en-IN")}\n\nPayment link: ${paymentLink}\n\nAfter payment we will send your confirmation and receipt.`
    );
  }

  if (!replies.length) {
    replies.push(
      language === "hi"
        ? "नमस्ते! मैं आपकी बुकिंग में मदद कर सकता हूँ। कमरे की उपलब्धता पूछें या चेक-इन समय जैसे सवाल पूछें।"
        : "Hello! I can help with bookings and hotel questions. Ask about room availability or FAQs like check-in time."
    );
  }

  for (const content of replies) {
    await prisma.whatsAppMessage.create({
      data: { conversationId: conversation.id, role: "BOT", content },
    });
  }

  const updated = await prisma.whatsAppConversation.update({
    where: { id: conversation.id },
    data: {
      stage,
      checkIn: checkIn ?? undefined,
      checkOut: checkOut ?? undefined,
      guests: guests ?? undefined,
      selectedProductId: selectedProductId ?? undefined,
      bookingId: bookingId ?? undefined,
      language,
      guestName: input.guestName || conversation.guestName,
    },
    include: {
      messages: { orderBy: { createdAt: "asc" } },
      bookings: {
        include: {
          items: { include: { product: true } },
          payments: true,
        },
      },
    },
  });

  return updated;
}
