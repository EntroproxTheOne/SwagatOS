import { PrismaClient, ProductType, ProductStatus, InventoryStatus, BookingSource, BookingStatus, PaymentStatus, MessageRole } from "@prisma/client";
import { addDays, format, startOfDay } from "date-fns";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function demoPasswordHash() {
  return bcrypt.hash("demo", 10);
}

function bookingCode(n: number) {
  return `BK-${1000 + n}`;
}

async function main() {
  await prisma.whatsAppMessage.deleteMany();
  await prisma.whatsAppConversation.deleteMany();
  await prisma.receipt.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.bookingItem.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.inventoryDay.deleteMany();
  await prisma.knowledgeBaseItem.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();
  await prisma.hotel.deleteMany();

  const hotel = await prisma.hotel.create({
    data: {
      name: "Hotel Sunrise Palace",
      location: "Jaipur, Rajasthan",
      contactNumber: "+91 98765 43210",
      email: "reservations@sunrisepalace.com",
      autoConfirmation: true,
      defaultCheckIn: "14:00",
      defaultCheckOut: "11:00",
      paymentProvider: "Razorpay",
      paymentConnected: true,
      notes: "Update room rates for the upcoming weekend.\nConfirm airport pickup for BK-1021.\nFollow up pending payments before evening.",
    },
  });

  const passwordHash = await demoPasswordHash();

  await prisma.user.createMany({
    data: [
      {
        name: "Arjun Singh",
        email: "arjun@sunrisepalace.com",
        phone: "+91 98765 43210",
        role: "Admin",
        hotelId: hotel.id,
        passwordHash,
      },
      {
        name: "Neha Sharma",
        email: "neha@sunrisepalace.com",
        phone: "+91 98765 43211",
        role: "Manager",
        hotelId: hotel.id,
        passwordHash,
      },
    ],
  });

  const rooms = await Promise.all([
    prisma.product.create({
      data: {
        hotelId: hotel.id,
        name: "Deluxe Room",
        type: ProductType.ROOM,
        basePrice: 4500,
        quantity: 9,
        maxGuests: 2,
        description: "Comfortable deluxe room with city view",
        inclusions: "Breakfast Included",
        status: ProductStatus.ACTIVE,
      },
    }),
    prisma.product.create({
      data: {
        hotelId: hotel.id,
        name: "Premium Room",
        type: ProductType.ROOM,
        basePrice: 6500,
        quantity: 6,
        maxGuests: 3,
        description: "Spacious premium room with balcony",
        inclusions: "Breakfast Included",
        status: ProductStatus.ACTIVE,
      },
    }),
    prisma.product.create({
      data: {
        hotelId: hotel.id,
        name: "Suite Room",
        type: ProductType.ROOM,
        basePrice: 11000,
        quantity: 3,
        maxGuests: 4,
        description: "Luxury suite with living area",
        inclusions: "Breakfast + Evening snacks",
        status: ProductStatus.ACTIVE,
      },
    }),
    prisma.product.create({
      data: {
        hotelId: hotel.id,
        name: "Family Room",
        type: ProductType.ROOM,
        basePrice: 8500,
        quantity: 4,
        maxGuests: 5,
        description: "Family room with twin beds",
        inclusions: "Breakfast Included",
        status: ProductStatus.ACTIVE,
      },
    }),
  ]);

  const addons = await Promise.all([
    prisma.product.create({
      data: {
        hotelId: hotel.id,
        name: "Breakfast Combo",
        type: ProductType.ADDON,
        basePrice: 1200,
        quantity: 50,
        description: "Buffet breakfast for 2",
        status: ProductStatus.ACTIVE,
      },
    }),
    prisma.product.create({
      data: {
        hotelId: hotel.id,
        name: "Airport Pickup",
        type: ProductType.ADDON,
        basePrice: 1500,
        quantity: 20,
        description: "Airport to hotel transfer",
        status: ProductStatus.ACTIVE,
      },
    }),
    prisma.product.create({
      data: {
        hotelId: hotel.id,
        name: "Late Checkout",
        type: ProductType.ADDON,
        basePrice: 1000,
        quantity: 20,
        description: "Checkout until 2 PM",
        status: ProductStatus.ACTIVE,
      },
    }),
    prisma.product.create({
      data: {
        hotelId: hotel.id,
        name: "Extra Bed",
        type: ProductType.ADDON,
        basePrice: 800,
        quantity: 15,
        description: "Extra bed for one night",
        status: ProductStatus.DRAFT,
      },
    }),
  ]);

  const today = startOfDay(new Date());
  for (const room of rooms) {
    for (let i = 0; i < 30; i++) {
      const date = addDays(today, i);
      let available = room.quantity;
      let status: InventoryStatus = InventoryStatus.AVAILABLE;

      if (i === 3) {
        available = Math.max(1, Math.floor(room.quantity * 0.2));
        status = InventoryStatus.LOW;
      } else if (i === 5 && room.name === "Suite Room") {
        available = 0;
        status = InventoryStatus.SOLD_OUT;
      } else if (i === 8 && room.name === "Deluxe Room") {
        available = 0;
        status = InventoryStatus.BLOCKED;
      } else if (i % 7 === 0) {
        available = Math.max(2, room.quantity - 3);
      }

      const weekendBump = [0, 6].includes(date.getDay()) ? 500 : 0;
      await prisma.inventoryDay.create({
        data: {
          productId: room.id,
          date,
          available,
          rate: room.basePrice + weekendBump,
          status,
        },
      });
    }
  }

  const deluxe = rooms[0];
  const premium = rooms[1];
  const breakfast = addons[0];
  const pickup = addons[1];

  const booking1 = await prisma.booking.create({
    data: {
      bookingCode: bookingCode(24),
      hotelId: hotel.id,
      guestName: "Rahul Mehta",
      guestPhone: "+91 98765 43210",
      guestEmail: "rahul@email.com",
      source: BookingSource.WHATSAPP,
      checkIn: addDays(today, 2),
      checkOut: addDays(today, 4),
      guests: 2,
      amount: 10500,
      paymentStatus: PaymentStatus.PAID,
      bookingStatus: BookingStatus.CONFIRMED,
      specialNotes: "Guest requested late check-out if available.",
      confirmationSent: true,
      items: {
        create: [
          { productId: deluxe.id, quantity: 1, unitPrice: 4500, nights: 2 },
          { productId: breakfast.id, quantity: 1, unitPrice: 1200, nights: 1 },
          { productId: pickup.id, quantity: 1, unitPrice: 1500, nights: 1 },
        ],
      },
    },
  });

  const booking2 = await prisma.booking.create({
    data: {
      bookingCode: bookingCode(23),
      hotelId: hotel.id,
      guestName: "Neha Sharma",
      guestPhone: "+91 99887 66554",
      guestEmail: "neha.g@email.com",
      source: BookingSource.CALL,
      checkIn: addDays(today, 1),
      checkOut: addDays(today, 3),
      guests: 2,
      amount: 13000,
      paymentStatus: PaymentStatus.PENDING,
      bookingStatus: BookingStatus.PENDING_PAYMENT,
      items: {
        create: [{ productId: premium.id, quantity: 1, unitPrice: 6500, nights: 2 }],
      },
    },
  });

  const booking3 = await prisma.booking.create({
    data: {
      bookingCode: bookingCode(22),
      hotelId: hotel.id,
      guestName: "Amit Patel",
      guestPhone: "+91 91234 56789",
      source: BookingSource.WALK_IN,
      checkIn: today,
      checkOut: addDays(today, 1),
      guests: 1,
      amount: 4500,
      paymentStatus: PaymentStatus.PAID,
      bookingStatus: BookingStatus.CONFIRMED,
      confirmationSent: true,
      items: {
        create: [{ productId: deluxe.id, quantity: 1, unitPrice: 4500, nights: 1 }],
      },
    },
  });

  const booking4 = await prisma.booking.create({
    data: {
      bookingCode: bookingCode(21),
      hotelId: hotel.id,
      guestName: "Priya Desai",
      guestPhone: "+91 97654 32109",
      source: BookingSource.MANUAL,
      checkIn: addDays(today, -2),
      checkOut: today,
      guests: 3,
      amount: 17000,
      paymentStatus: PaymentStatus.PAID,
      bookingStatus: BookingStatus.COMPLETED,
      confirmationSent: true,
      items: {
        create: [{ productId: premium.id, quantity: 1, unitPrice: 6500, nights: 2 }],
      },
    },
  });

  const booking5 = await prisma.booking.create({
    data: {
      bookingCode: bookingCode(20),
      hotelId: hotel.id,
      guestName: "Vikram Singh",
      guestPhone: "+91 96543 21098",
      source: BookingSource.WHATSAPP,
      checkIn: addDays(today, 5),
      checkOut: addDays(today, 7),
      guests: 2,
      amount: 9000,
      paymentStatus: PaymentStatus.FAILED,
      bookingStatus: BookingStatus.CANCELLED,
      items: {
        create: [{ productId: deluxe.id, quantity: 1, unitPrice: 4500, nights: 2 }],
      },
    },
  });

  const payment1 = await prisma.payment.create({
    data: {
      hotelId: hotel.id,
      bookingId: booking1.id,
      amount: 10500,
      method: "UPI",
      status: PaymentStatus.PAID,
      paymentLink: `https://pay.swagatos.app/link/${booking1.bookingCode}`,
      paidAt: addDays(today, -1),
    },
  });

  await prisma.payment.create({
    data: {
      hotelId: hotel.id,
      bookingId: booking2.id,
      amount: 13000,
      method: "Card (Visa)",
      status: PaymentStatus.PENDING,
      paymentLink: `https://pay.swagatos.app/link/${booking2.bookingCode}`,
    },
  });

  await prisma.payment.create({
    data: {
      hotelId: hotel.id,
      bookingId: booking3.id,
      amount: 4500,
      method: "UPI",
      status: PaymentStatus.PAID,
      paymentLink: `https://pay.swagatos.app/link/${booking3.bookingCode}`,
      paidAt: today,
    },
  });

  await prisma.payment.create({
    data: {
      hotelId: hotel.id,
      bookingId: booking5.id,
      amount: 9000,
      method: "Net Banking",
      status: PaymentStatus.FAILED,
      paymentLink: `https://pay.swagatos.app/link/${booking5.bookingCode}`,
    },
  });

  await prisma.receipt.create({
    data: {
      hotelId: hotel.id,
      bookingId: booking1.id,
      paymentId: payment1.id,
      receiptCode: `RCP-${booking1.bookingCode}`,
      htmlContent: `<h1>Receipt ${booking1.bookingCode}</h1>`,
    },
  });

  const kbItems = [
    { question: "What is the check-in time?", answer: "Check-in starts at 2:00 PM. Early check-in is subject to availability.", language: "en", category: "Check-in/check-out" },
    { question: "चेक-इन का समय क्या है?", answer: "चेक-इन दोपहर 2:00 बजे से शुरू होता है। जल्दी चेक-इन उपलब्धता पर निर्भर है।", language: "hi", category: "Check-in/check-out" },
    { question: "चेक-इनची वेळ काय आहे?", answer: "चेक-इन दुपारी 2:00 वाजता सुरू होते. लवकर चेक-इन उपलब्धतेनुसार आहे.", language: "mr", category: "Check-in/check-out" },
    { question: "Is breakfast included?", answer: "Yes, breakfast is included with Deluxe, Premium, Suite, and Family rooms.", language: "en", category: "Breakfast/food" },
    { question: "Is parking available?", answer: "Yes, free parking is available for hotel guests.", language: "en", category: "Parking" },
    { question: "What is the cancellation policy?", answer: "Free cancellation up to 24 hours before check-in. After that, one night charge applies.", language: "en", category: "Cancellation policy" },
    { question: "Do you offer airport pickup?", answer: "Yes, airport pickup is available for ₹1,500. You can add it while booking.", language: "en", category: "Airport pickup" },
    { question: "Where is the hotel located?", answer: "Hotel Sunrise Palace is in Jaipur, Rajasthan, near the city center.", language: "en", category: "Location" },
    { question: "What payment methods do you accept?", answer: "We accept UPI, cards, and net banking through Razorpay payment links.", language: "en", category: "Payment policy" },
    { question: "Can I get late checkout?", answer: "Late checkout until 2 PM is available for ₹1,000, subject to availability.", language: "en", category: "Early check-in / late checkout" },
  ];

  await prisma.knowledgeBaseItem.createMany({
    data: kbItems.map((item) => ({ ...item, hotelId: hotel.id, active: true })),
  });

  const conversation = await prisma.whatsAppConversation.create({
    data: {
      hotelId: hotel.id,
      guestName: "Rahul Sharma",
      guestPhone: "+91 98860 12345",
      language: "en",
      stage: "enquiry",
      messages: {
        create: [
          {
            role: MessageRole.GUEST,
            content: "Hi, do you have rooms available for 2 adults from 24–26 May?",
          },
        ],
      },
    },
  });

  console.log("Seeded hotel:", hotel.name);
  console.log("Rooms:", rooms.map((r) => r.name).join(", "));
  console.log("Bookings:", [booking1, booking2, booking3, booking4, booking5].map((b) => b.bookingCode).join(", "));
  console.log("Conversation:", conversation.id);
  console.log("Today:", format(today, "yyyy-MM-dd"));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
