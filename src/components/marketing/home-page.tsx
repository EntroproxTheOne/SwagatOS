"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BedDouble,
  BookOpen,
  CalendarCheck2,
  CalendarRange,
  CheckCircle2,
  ConciergeBell,
  CreditCard,
  Globe2,
  LayoutDashboard,
  LayoutTemplate,
  LineChart,
  MessageCircle,
  Network,
  ReceiptText,
  Settings,
  Sparkles,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/marketing/scroll-reveal";
import { cn } from "@/lib/utils";

type FeatureSection = {
  id: string;
  icon: LucideIcon;
  suiteName: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  phase: "now" | "next";
  accent: "teal" | "gold" | "sage";
  mock: {
    label: string;
    rows: { label: string; value: string; highlight?: boolean }[];
  };
};

const flowSteps = [
  "Guest asks on WhatsApp",
  "Bot answers from hotel knowledge base",
  "Availability and rates are checked",
  "Booking is created",
  "Payment link is sent",
  "Receipt and confirmation are generated",
  "Dashboard and inventory update",
];

const platformStats = [
  { value: "< 2 min", label: "to answer a WhatsApp enquiry" },
  { value: "1 screen", label: "for bookings, pay & inventory" },
  { value: "UPI + card", label: "payment links out of the box" },
  { value: "Hindi · English", label: "guest-facing replies" },
];

const valuePillars = [
  {
    title: "Stop losing bookings in chat",
    text: "Guests ask on WhatsApp at all hours. SwagatOS pulls availability, rates, and hotel policies into every reply — so staff respond with facts, not guesswork.",
  },
  {
    title: "Keep inventory honest",
    text: "When a room is booked, the calendar updates. When payment lands, the receipt is ready. No more updating three spreadsheets after one phone call.",
  },
  {
    title: "Built for Indian hotels",
    text: "INR pricing, UPI-friendly payment links, multilingual guest messaging, and workflows sized for 10–80 room independent properties — not enterprise chains.",
  },
];

const featureSections: FeatureSection[] = [
  {
    id: "dashboard",
    icon: LayoutDashboard,
    suiteName: "Swagat Desk",
    title: "Command Dashboard",
    tagline: "What needs action right now",
    description:
      "Start every shift knowing what matters. See today's check-ins, pending payments, recent bookings, and staff notes without opening five different tools.",
    bullets: [
      "Today's arrivals and departures at a glance",
      "Pending payment follow-ups surfaced automatically",
      "Recent bookings and enquiry activity",
      "One-click jump to bookings, inventory, or WhatsApp",
    ],
    phase: "now",
    accent: "teal",
    mock: {
      label: "Morning briefing",
      rows: [
        { label: "Check-ins today", value: "6 guests", highlight: true },
        { label: "Pending payments", value: "₹24,500" },
        { label: "New enquiries", value: "12 since 8 AM" },
        { label: "Rooms blocked", value: "2 offline" },
      ],
    },
  },
  {
    id: "bookings",
    icon: CalendarCheck2,
    suiteName: "Swagat Desk",
    title: "Bookings",
    tagline: "Reservations from every channel",
    description:
      "Create and manage bookings from WhatsApp, phone, walk-in, or offline demand. Every reservation links to inventory, payments, and receipts in one record.",
    bullets: [
      "Create bookings with room, dates, and add-ons",
      "Track status from enquiry to confirmed stay",
      "Attach guest details and special requests",
      "Cancel or modify with inventory rollback",
    ],
    phase: "now",
    accent: "gold",
    mock: {
      label: "Active reservation",
      rows: [
        { label: "Booking", value: "BK-1024", highlight: true },
        { label: "Guest", value: "Priya Sharma" },
        { label: "Stay", value: "2 nights · Deluxe" },
        { label: "Status", value: "Payment link sent" },
      ],
    },
  },
  {
    id: "products",
    icon: BedDouble,
    suiteName: "Swagat Desk",
    title: "Products & Rooms",
    tagline: "Rooms, add-ons, and services",
    description:
      "Define every bookable product — Deluxe Rooms, Premium Suites, breakfast, airport pickup, late checkout — with pricing rules staff can trust.",
    bullets: [
      "Room types with capacity and amenities",
      "Add-on services bundled into bookings",
      "Base rates and seasonal overrides",
      "Multilingual product names for guests",
    ],
    phase: "now",
    accent: "sage",
    mock: {
      label: "Product catalog",
      rows: [
        { label: "Deluxe Room", value: "₹4,500 / night", highlight: true },
        { label: "Premium Room", value: "₹6,200 / night" },
        { label: "Breakfast add-on", value: "₹350 / guest" },
        { label: "Airport pickup", value: "₹1,200 flat" },
      ],
    },
  },
  {
    id: "inventory",
    icon: CalendarRange,
    suiteName: "Swagat Desk",
    title: "Inventory & Rates",
    tagline: "Tape-chart control",
    description:
      "Update room availability and nightly rates in a calendar matrix. Block rooms for offline demand and stop double-booking before it happens.",
    bullets: [
      "Matrix view across room types and dates",
      "Block inventory for phone or walk-in holds",
      "Rate overrides for weekends and events",
      "Instant sync with booking creation",
    ],
    phase: "now",
    accent: "teal",
    mock: {
      label: "Weekend matrix",
      rows: [
        { label: "Fri · Deluxe", value: "3 available", highlight: true },
        { label: "Sat · Deluxe", value: "1 available" },
        { label: "Sun · Premium", value: "Sold out" },
        { label: "Rate override", value: "+15% weekend" },
      ],
    },
  },
  {
    id: "payments",
    icon: CreditCard,
    suiteName: "Swagat Pay",
    title: "Payments",
    tagline: "Links, status, and reconciliation",
    description:
      "Generate checkout links, track pending and paid transactions, mark payments manually, and connect payment status directly to each booking.",
    bullets: [
      "One-click payment link generation",
      "Pending, paid, and failed status tracking",
      "Manual payment marking for cash or UPI",
      "Amount tied to booking and receipt",
    ],
    phase: "now",
    accent: "gold",
    mock: {
      label: "Payment tracker",
      rows: [
        { label: "BK-1024", value: "₹9,000 pending", highlight: true },
        { label: "BK-1021", value: "₹6,400 paid" },
        { label: "Link expires", value: "24 hours" },
        { label: "Method", value: "UPI / Card" },
      ],
    },
  },
  {
    id: "receipts",
    icon: ReceiptText,
    suiteName: "Swagat Pay",
    title: "Receipts",
    tagline: "Proof guests can trust",
    description:
      "Clean receipt pages with guest, stay, room, add-ons, amount, payment method, and cancellation details — ready to share on WhatsApp.",
    bullets: [
      "Branded receipt pages per hotel",
      "Line items for room and add-ons",
      "Payment and cancellation policy shown",
      "Shareable link for guest confirmation",
    ],
    phase: "now",
    accent: "sage",
    mock: {
      label: "Receipt preview",
      rows: [
        { label: "Hotel Sunrise Palace", value: "Confirmed", highlight: true },
        { label: "Room total", value: "₹8,100" },
        { label: "Add-ons", value: "₹900" },
        { label: "Grand total", value: "₹9,000" },
      ],
    },
  },
  {
    id: "knowledge-base",
    icon: BookOpen,
    suiteName: "Swagat Sarthi",
    title: "Knowledge Base",
    tagline: "Hotel answers on autopilot",
    description:
      "Store FAQs for check-in, breakfast, parking, cancellation, pickup, and policies. Power multilingual WhatsApp responses without retyping the same answers.",
    bullets: [
      "Structured FAQ categories per hotel",
      "Policies for cancellation and check-in",
      "Multilingual snippets for guests",
      "Feeds directly into WhatsApp flow",
    ],
    phase: "now",
    accent: "teal",
    mock: {
      label: "FAQ library",
      rows: [
        { label: "Check-in time", value: "2:00 PM", highlight: true },
        { label: "Breakfast", value: "7–10 AM included" },
        { label: "Parking", value: "Free on-site" },
        { label: "Cancellation", value: "48h free cancel" },
      ],
    },
  },
  {
    id: "whatsapp",
    icon: MessageCircle,
    suiteName: "Swagat Sarthi",
    title: "WhatsApp Booking Flow",
    tagline: "Enquiry to confirmed stay",
    description:
      "Turn a WhatsApp message into a booking, checkout link, receipt, and confirmation while staff sees the full journey on one timeline.",
    bullets: [
      "Guest enquiry captured automatically",
      "Availability and rates checked in flow",
      "Booking created with payment link sent",
      "Confirmation and receipt delivered",
    ],
    phase: "now",
    accent: "gold",
    mock: {
      label: "Live conversation",
      rows: [
        { label: "Guest", value: "Deluxe for 2 nights?", highlight: true },
        { label: "Bot", value: "Available · ₹9,000 total" },
        { label: "Action", value: "Booking BK-1024 created" },
        { label: "Sent", value: "Payment link + receipt" },
      ],
    },
  },
  {
    id: "settings",
    icon: Settings,
    suiteName: "Swagat Desk",
    title: "Settings",
    tagline: "Hotel profile and team",
    description:
      "Keep hotel details, team roles, booking preferences, and payment integration status organized so every staff member works from the same source of truth.",
    bullets: [
      "Hotel profile, address, and contact",
      "Team members with role-based access",
      "Booking and payment preferences",
      "Integration status at a glance",
    ],
    phase: "now",
    accent: "sage",
    mock: {
      label: "Hotel profile",
      rows: [
        { label: "Property", value: "Sunrise Palace", highlight: true },
        { label: "Rooms", value: "24 keys" },
        { label: "Team", value: "4 staff accounts" },
        { label: "Payments", value: "Razorpay connected" },
      ],
    },
  },
  {
    id: "setu",
    icon: Network,
    suiteName: "Swagat Setu",
    title: "Channel Manager",
    tagline: "OTA distribution bridge",
    description:
      "Sync rates, inventory, and bookings across MMT, Goibibo, Booking.com, Agoda, Expedia, Airbnb, and similar channels — one inventory truth for every listing.",
    bullets: [
      "Two-way sync with major OTAs",
      "Rate parity rules across channels",
      "Booking import into Swagat Desk",
      "Stop overbooking across listings",
    ],
    phase: "next",
    accent: "teal",
    mock: {
      label: "Channel sync",
      rows: [
        { label: "MakeMyTrip", value: "Rates synced", highlight: true },
        { label: "Booking.com", value: "Inventory synced" },
        { label: "Goibibo", value: "2 new bookings" },
        { label: "Parity check", value: "All clear" },
      ],
    },
  },
  {
    id: "direct",
    icon: Globe2,
    suiteName: "Swagat Direct",
    title: "Direct Booking Engine",
    tagline: "Commission-free reservations",
    description:
      "Give hotels a direct booking link with live availability, room selection, and mobile-first checkout — built for guests who find you on Google or Instagram.",
    bullets: [
      "Embeddable booking widget",
      "Real-time availability from inventory",
      "Mobile checkout with UPI support",
      "Connects to Swagat Pay receipts",
    ],
    phase: "next",
    accent: "gold",
    mock: {
      label: "Direct booking",
      rows: [
        { label: "sunrisepalace.in/book", value: "Live", highlight: true },
        { label: "Conversion", value: "18% this week" },
        { label: "Avg. booking", value: "₹7,200" },
        { label: "Commission saved", value: "₹12,400" },
      ],
    },
  },
  {
    id: "reception",
    icon: ConciergeBell,
    suiteName: "Swagat Reception",
    title: "Front Desk Operations",
    tagline: "Check-in to check-out",
    description:
      "Lightweight PMS workflows for front desk — guest check-in, room allocation, stay lifecycle, and check-out without the complexity of legacy systems.",
    bullets: [
      "Digital check-in and ID capture",
      "Room assignment on arrival",
      "In-stay notes and requests",
      "Express check-out with folio",
    ],
    phase: "next",
    accent: "sage",
    mock: {
      label: "Front desk queue",
      rows: [
        { label: "Arriving 2 PM", value: "4 guests", highlight: true },
        { label: "Room 204", value: "Ready · Deluxe" },
        { label: "Late checkout", value: "Room 118 approved" },
        { label: "Departing", value: "2 by noon" },
      ],
    },
  },
  {
    id: "drishti",
    icon: LineChart,
    suiteName: "Swagat Drishti",
    title: "Revenue & Insights",
    tagline: "See what drives bookings",
    description:
      "Explain rate changes, booking value movement, guest feedback, and promo mismatch signals in plain language — not spreadsheet archaeology.",
    bullets: [
      "RevPAR and occupancy trends",
      "Channel contribution breakdown",
      "Guest sentiment from feedback",
      "Rate change recommendations",
    ],
    phase: "next",
    accent: "teal",
    mock: {
      label: "Weekly insight",
      rows: [
        { label: "Occupancy", value: "78% ↑ 12%", highlight: true },
        { label: "ADR", value: "₹5,100" },
        { label: "Top channel", value: "WhatsApp direct" },
        { label: "Alert", value: "Weekend underpriced" },
      ],
    },
  },
  {
    id: "bhoj",
    icon: UtensilsCrossed,
    suiteName: "Swagat Bhoj",
    title: "Restaurant POS",
    tagline: "F&B connected to stays",
    description:
      "Restaurant orders, kitchen tickets, room service, and F&B billing linked to guest rooms — so the front desk always knows what's on tab.",
    bullets: [
      "Table and room service orders",
      "Kitchen display tickets",
      "Charge to room folio",
      "Daily F&B revenue summary",
    ],
    phase: "next",
    accent: "gold",
    mock: {
      label: "Kitchen board",
      rows: [
        { label: "Table 7", value: "2× Masala Dosa", highlight: true },
        { label: "Room 204", value: "Room service · ₹680" },
        { label: "Prep time", value: "12 min avg" },
        { label: "Today's F&B", value: "₹18,400" },
      ],
    },
  },
  {
    id: "sites",
    icon: LayoutTemplate,
    suiteName: "Swagat Sites",
    title: "Hotel Website Builder",
    tagline: "Your brand, bookable online",
    description:
      "Launch a mobile-friendly hotel website with room pages, amenities, gallery, local SEO, and direct booking hooks — no agency required.",
    bullets: [
      "Template-based hotel websites",
      "Room pages with live rates",
      "Gallery, amenities, and location",
      "SEO and Swagat Direct integration",
    ],
    phase: "next",
    accent: "sage",
    mock: {
      label: "Site builder",
      rows: [
        { label: "sunrisepalace.in", value: "Published", highlight: true },
        { label: "Pages", value: "Rooms · Dining · Gallery" },
        { label: "Mobile score", value: "94 / 100" },
        { label: "Book CTA", value: "Swagat Direct linked" },
      ],
    },
  },
];

const navLinks = featureSections.map((f) => ({
  id: f.id,
  label: f.title.split(" ")[0] === "Knowledge" ? "KB" : f.title.split(" ")[0],
}));

const accentStyles = {
  teal: {
    chip: "bg-primary/10 text-primary",
    glow: "from-primary/20 via-primary-soft/30 to-transparent",
    icon: "bg-primary text-white",
    bar: "from-primary via-primary-soft to-primary",
  },
  gold: {
    chip: "bg-accent/25 text-accent-fg",
    glow: "from-accent/25 via-accent/10 to-transparent",
    icon: "bg-accent text-accent-fg",
    bar: "from-accent via-accent/60 to-primary-soft",
  },
  sage: {
    chip: "bg-primary-soft/40 text-primary",
    glow: "from-primary-soft/30 via-primary-soft/10 to-transparent",
    icon: "bg-primary-soft text-primary",
    bar: "from-primary-soft via-primary/40 to-accent",
  },
};

function FeatureMockPanel({ feature }: { feature: FeatureSection }) {
  const styles = accentStyles[feature.accent];
  const Icon = feature.icon;

  return (
    <div className="relative">
      <div className={cn("pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br opacity-80 blur-2xl", styles.glow)} />
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-xl">
        <div className={cn("h-1.5 w-full bg-gradient-to-r", styles.bar)} />
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", styles.icon)}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{feature.suiteName}</p>
              <p className="font-bold text-foreground">{feature.mock.label}</p>
            </div>
          </div>
          <span className="text-xs text-muted">{feature.suiteName}</span>
        </div>
        <div className="space-y-2 p-5">
          {feature.mock.rows.map((row) => (
            <div
              key={row.label}
              className={cn(
                "flex items-center justify-between rounded-lg px-4 py-3 text-sm transition",
                row.highlight ? "bg-primary/5 font-semibold text-primary" : "bg-surface-muted text-foreground"
              )}
            >
              <span className="text-muted">{row.label}</span>
              <span>{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HomePage() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = featureSections.map((f) => f.id);
    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.35, rootMargin: "-20% 0px -55% 0px" }
      );
      observer.observe(el);
      return observer;
    });

    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled ? "border-border bg-surface/95 shadow-sm backdrop-blur-md" : "border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
          <Link href="/" className="flex shrink-0 items-center gap-3 transition hover:opacity-80">
            <img src="/brand/swagatos-icon-light.svg" alt="SwagatOS" className="h-9 w-9" />
            <span className="text-lg font-bold text-primary">SwagatOS</span>
          </Link>

          <nav className="hidden items-center gap-1 overflow-x-auto lg:flex">
            {navLinks.slice(0, 8).map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold transition",
                  activeSection === link.id
                    ? "bg-primary text-white"
                    : "text-muted hover:bg-surface-muted hover:text-foreground"
                )}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#setu"
              className="rounded-full px-3 py-1.5 text-xs font-semibold text-muted hover:bg-surface-muted hover:text-foreground"
            >
              More
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link href="/login">
              <Button variant="outline" size="sm">
                Log in
              </Button>
            </Link>
            <a href="mailto:sales@swagatos.app">
              <Button variant="accent" size="sm">
                Book a Demo
              </Button>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border bg-[#004643] px-6 pb-24 pt-16 text-white md:pb-32 md:pt-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(249,188,96,0.22),transparent_42%),radial-gradient(circle_at_85%_10%,rgba(171,209,198,0.25),transparent_38%),linear-gradient(160deg,transparent,rgba(0,30,29,0.45))]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <ScrollReveal>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-[#abd1c6]">
                <Sparkles className="h-4 w-4 text-accent" />
                The WhatsApp-first operating system for Indian hotels
              </p>
              <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] md:text-6xl lg:text-7xl">
                One platform.
                <span className="block text-accent">Every hotel workflow.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#abd1c6]">
                Manage WhatsApp enquiries, room inventory, payment links, receipts, and daily operations from one platform — built for independent hotels across India.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/login">
                  <Button variant="accent" size="lg" className="gap-2 animate-pulse-glow">
                    Log in to your hotel <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="#why-swagatos">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white/30 bg-transparent text-white hover:bg-white/10"
                  >
                    See how it works
                  </Button>
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150} direction="right">
              <div className="relative min-h-[480px]">
                <div className="absolute right-0 top-0 w-[88%] rounded-2xl border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur animate-float-card">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-semibold">WhatsApp enquiry</span>
                    <MessageCircle className="h-5 w-5 text-accent" />
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="ml-auto w-4/5 rounded-2xl rounded-tr-sm bg-accent p-3 text-accent-fg">
                      Do you have Deluxe rooms for 2 adults this weekend?
                    </div>
                    <div className="w-4/5 rounded-2xl rounded-tl-sm bg-white p-3 text-foreground">
                      Yes. Deluxe Room available with breakfast. Total ₹9,000 for 2 nights.
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-8 left-0 w-[80%] rounded-2xl border border-white/15 bg-white p-5 text-foreground shadow-2xl animate-float-card-slow">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted">Booking created</p>
                      <h3 className="text-xl font-bold text-primary">BK-1024</h3>
                    </div>
                    <CheckCircle2 className="h-8 w-8 text-success" />
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {["Stay · 2 nights", "Payment · Link sent", "Inventory · Updated", "Receipt · Ready"].map(
                      (item) => (
                        <div key={item} className="rounded-lg bg-surface-muted p-3 font-semibold">
                          {item}
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Marquee */}
        <section className="border-b border-border bg-surface py-6">
          <div className="overflow-hidden">
            <div className="flex w-max gap-3 animate-marquee-left">
              {[...flowSteps, ...flowSteps].map((step, index) => (
                <div
                  key={`${step}-${index}`}
                  className="flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-primary"
                >
                  <Sparkles className="h-4 w-4 text-accent" />
                  {step}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-border bg-surface-muted px-6 py-14">
          <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {platformStats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 80}>
                <div className="rounded-2xl border border-border bg-surface p-6 text-center shadow-sm">
                  <div className="text-3xl font-bold text-primary md:text-4xl">{stat.value}</div>
                  <p className="mt-2 text-sm font-medium text-muted">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Value proposition */}
        <section id="why-swagatos" className="border-t border-border bg-surface px-6 py-20 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <ScrollReveal direction="left">
                <p className="text-sm font-semibold uppercase tracking-widest text-primary">Why hotels use SwagatOS</p>
                <h2 className="mt-4 text-3xl font-bold leading-tight md:text-5xl">
                  Less chaos at the front desk. More confirmed stays.
                </h2>
                <p className="mt-5 text-lg leading-8 text-muted">
                  Most small hotels juggle WhatsApp, phone calls, OTAs, and a notebook for inventory. SwagatOS replaces that patchwork with one system your team can actually run day to day.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/login">
                    <Button variant="accent" className="gap-2">
                      Get started <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <a href="mailto:sales@swagatos.app">
                    <Button variant="outline">Talk to sales</Button>
                  </a>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={100}>
                <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-lg">
                  <div className="flex items-center gap-2 border-b border-border bg-surface-muted px-4 py-3">
                    <div className="h-2.5 w-2.5 rounded-full bg-danger/80" />
                    <div className="h-2.5 w-2.5 rounded-full bg-warning/80" />
                    <div className="h-2.5 w-2.5 rounded-full bg-success/80" />
                    <span className="ml-2 text-xs font-medium text-muted">app.swagatos.app — Hotel Sunrise Palace</span>
                  </div>
                  <div className="grid gap-px bg-border sm:grid-cols-[140px_1fr]">
                    <div className="space-y-1 bg-surface p-3 text-xs font-medium text-muted">
                      {["Dashboard", "Bookings", "Inventory", "Payments", "WhatsApp"].map((item, i) => (
                        <div
                          key={item}
                          className={cn(
                            "rounded-md px-3 py-2",
                            i === 0 ? "bg-primary text-white" : "text-foreground"
                          )}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                    <div className="space-y-3 bg-surface p-5">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-foreground">Today&apos;s overview</p>
                        <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-semibold text-success">
                          6 check-ins
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { label: "Pending payments", value: "₹24,500" },
                          { label: "Open enquiries", value: "12" },
                          { label: "Rooms available", value: "8 tonight" },
                          { label: "Confirmed today", value: "4 bookings" },
                        ].map((row) => (
                          <div key={row.label} className="rounded-lg bg-surface-muted px-3 py-2.5">
                            <p className="text-[11px] text-muted">{row.label}</p>
                            <p className="text-sm font-bold text-primary">{row.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {valuePillars.map((pillar, i) => (
                <ScrollReveal key={pillar.title} delay={i * 80}>
                  <div className="h-full rounded-2xl border border-border bg-background p-6">
                    <h3 className="text-lg font-bold text-foreground">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{pillar.text}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Feature sections */}
        {featureSections.map((feature, index) => {
          const reversed = index % 2 === 1;
          const styles = accentStyles[feature.accent];
          const Icon = feature.icon;

          return (
            <section
              key={feature.id}
              id={feature.id}
              className={cn(
                "scroll-mt-24 border-t border-border px-6 py-20 md:py-28",
                index % 2 === 0 ? "bg-background" : "bg-surface-muted"
              )}
            >
              <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <ScrollReveal
                  direction={reversed ? "right" : "left"}
                  className={cn(reversed && "lg:order-2")}
                >
                  <span className={cn("inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide", styles.chip)}>
                    {feature.suiteName}
                  </span>
                  <div className="mt-5 flex items-center gap-4">
                    <div className={cn("flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm", styles.icon)}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wide text-muted">{feature.tagline}</p>
                      <h3 className="text-3xl font-bold text-foreground md:text-4xl">{feature.title}</h3>
                    </div>
                  </div>
                  <p className="mt-6 text-lg leading-8 text-muted">{feature.description}</p>
                  <ul className="mt-6 space-y-3">
                    {feature.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm leading-6 text-foreground">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  {feature.phase === "now" && (
                    <div className="mt-8">
                      <Link href="/login">
                        <Button variant="accent" className="gap-2">
                          Get started <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  )}
                </ScrollReveal>

                <ScrollReveal
                  delay={120}
                  direction={reversed ? "left" : "right"}
                  className={cn(reversed && "lg:order-1")}
                >
                  <FeatureMockPanel feature={feature} />
                </ScrollReveal>
              </div>
            </section>
          );
        })}

        {/* Journey */}
        <section className="border-t border-border bg-[#004643] px-6 py-20 text-white md:py-28">
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-sm font-semibold uppercase tracking-widest text-[#abd1c6]">End-to-end journey</p>
                <h2 className="mt-4 text-3xl font-bold md:text-5xl">
                  One guest message becomes a full operations update
                </h2>
              </div>
            </ScrollReveal>

            <div className="mt-14 grid gap-4 md:grid-cols-7">
              {flowSteps.map((step, index) => (
                <ScrollReveal key={step} delay={index * 60}>
                  <div className="relative rounded-xl border border-white/15 bg-white/10 p-4 text-center backdrop-blur">
                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-fg">
                      {index + 1}
                    </div>
                    <p className="text-sm font-semibold leading-5">{step}</p>
                    {index < flowSteps.length - 1 && (
                      <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-accent md:block" />
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border px-6 py-20 md:py-28">
          <ScrollReveal>
            <div className="mx-auto max-w-4xl rounded-3xl border border-border bg-surface p-10 text-center shadow-lg md:p-14">
              <h2 className="text-3xl font-bold md:text-4xl">Ready to run your hotel on SwagatOS?</h2>
              <p className="mx-auto mt-4 max-w-xl text-muted">
                Set up your property, connect your team, and start handling enquiries, bookings, and payments from one place.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/login">
                  <Button variant="accent" size="lg">
                    Log in
                  </Button>
                </Link>
                <a href="mailto:sales@swagatos.app">
                  <Button variant="outline" size="lg">
                    Book a Demo
                  </Button>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted">
        SwagatOS — hotel operations for independent properties in India
      </footer>
    </div>
  );
}
