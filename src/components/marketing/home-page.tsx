"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  BedDouble,
  Building2,
  CalendarCheck2,
  Check,
  ChevronDown,
  CircleCheck,
  CreditCard,
  Headphones,
  Hotel,
  House,
  LayoutDashboard,
  Menu,
  MessageCircle,
  Send,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const bookingSteps = [
  {
    label: "Enquiry",
    title: "Enquiry received",
    guest: "Hi, I need a Deluxe room for 2 nights this weekend.",
    reply: "Namaste Rahul! A Deluxe room is available with breakfast.",
    status: "New enquiry",
    room: "Deluxe Room",
    dates: "18-20 July",
    total: "INR 5,600",
  },
  {
    label: "Availability",
    title: "Availability checked",
    guest: "Is it available for two adults?",
    reply: "Yes. We have 3 Deluxe rooms left at INR 2,500 per night.",
    status: "Room held",
    room: "Deluxe Room",
    dates: "18-20 July",
    total: "INR 5,600",
  },
  {
    label: "Payment",
    title: "Payment pending",
    guest: "Please reserve it for me.",
    reply: "Done. Booking BK-1024 is on hold. Your secure payment link is ready.",
    status: "Link sent",
    room: "Deluxe Room",
    dates: "18-20 July",
    total: "INR 5,600",
  },
  {
    label: "Confirmed",
    title: "Booking confirmed",
    guest: "Payment completed.",
    reply: "Thank you, Rahul. Your stay is confirmed and the receipt is ready.",
    status: "Confirmed",
    room: "Deluxe Room",
    dates: "18-20 July",
    total: "INR 5,600",
  },
];

type MenuItem = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

const navigation: Record<string, MenuItem[]> = {
  Platform: [
    { title: "Command center", description: "Today\'s hotel operations in one calm view.", href: "#demo", icon: LayoutDashboard },
    { title: "WhatsApp bookings", description: "Turn conversations into confirmed stays.", href: "#journey", icon: MessageCircle },
    { title: "Payments", description: "Send links and reconcile every booking.", href: "#demo", icon: CreditCard },
  ],
  Solutions: [
    { title: "Independent hotels", description: "Run lean teams without enterprise complexity.", href: "#hotel-work", icon: Hotel },
    { title: "Resorts", description: "Coordinate rooms, activities, and guest requests.", href: "#hotel-work", icon: Building2 },
    { title: "Homestays", description: "Automate repetitive guest conversations.", href: "#hotel-work", icon: House },
  ],
  Products: [
    { title: "Swagat Starter", description: "The essentials for WhatsApp-first operations.", href: "#suite", icon: MessageCircle },
    { title: "Swagat Pro", description: "Revenue and workflow tools for growing hotels.", href: "#suite", icon: BarChart3 },
    { title: "Swagat Enterprise", description: "Multi-property controls and custom reporting.", href: "#suite", icon: Building2 },
  ],
  Resources: [
    { title: "Hotel workflows", description: "See the complete guest-to-booking journey.", href: "#hotel-work", icon: CalendarCheck2 },
    { title: "Regional support", description: "Onboarding and support in Indian languages.", href: "#support", icon: Headphones },
    { title: "Book a demo", description: "Walk through SwagatOS with our team.", href: "mailto:sales@swagatos.app", icon: Send },
  ],
};

const journey = [
  { icon: MessageCircle, title: "Guest message", text: "A guest asks about a room on WhatsApp." },
  { icon: Sparkles, title: "AI reply", text: "A fast answer uses your hotel knowledge." },
  { icon: BedDouble, title: "Availability", text: "Live inventory confirms room and rate." },
  { icon: CreditCard, title: "Payment", text: "A secure checkout link is sent in chat." },
  { icon: CircleCheck, title: "Confirmation", text: "Receipt, booking, and inventory update." },
];

const plans = [
  {
    name: "Swagat Starter",
    note: "For independent hotels replacing repetitive front-desk work.",
    icon: MessageCircle,
    features: ["WhatsApp auto-replies", "Instant payment links", "Centralized booking history"],
  },
  {
    name: "Swagat Pro",
    note: "For growing boutique properties and busy hotel teams.",
    icon: BedDouble,
    featured: true,
    features: ["Everything in Starter", "Channel manager sync", "Smart room allocation", "Staff task management"],
  },
  {
    name: "Swagat Enterprise",
    note: "For multi-property groups that need visibility and control.",
    icon: BarChart3,
    features: ["Multi-property dashboard", "Custom financial reports", "Dedicated account manager"],
  },
];

function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-[#e7e2d9] bg-[#fff9f0]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-[#00342b]">
          <Image src="/brand/swagatos-icon-light.svg" alt="SwagatOS" width={34} height={34} className="h-8 w-8 rounded-md" priority />
          <span className="font-serif text-xl font-bold sm:text-2xl">Swagat platform</span>
        </Link>

        <nav className="hidden h-full items-center gap-7 md:flex" aria-label="Main navigation">
          {Object.keys(navigation).map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => setOpenMenu((current) => (current === label ? null : label))}
              className={cn(
                "flex h-full items-center gap-1 border-b-2 px-1 text-sm transition",
                openMenu === label
                  ? "border-[#00342b] font-semibold text-[#00342b]"
                  : "border-transparent text-[#3f4945] hover:text-[#00342b]"
              )}
              aria-expanded={openMenu === label}
            >
              {label}
              <ChevronDown className={cn("h-4 w-4 transition", openMenu === label && "rotate-180")} />
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link href="/login" className="text-sm font-medium text-[#00342b] hover:underline">Log in</Link>
          <a href="mailto:sales@swagatos.app" className="rounded-lg bg-[#00342b] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(0,77,64,0.12)] transition hover:bg-[#004d40]">Book Demo</a>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-[#bfc9c4] text-[#00342b] md:hidden"
          onClick={() => setMobileOpen((value) => !value)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {openMenu && (
        <div className="absolute left-0 right-0 top-full hidden border-b border-[#d8d2c9] bg-white shadow-[0_16px_32px_rgba(0,52,43,0.10)] md:block">
          <div className="mx-auto grid max-w-[1080px] grid-cols-[220px_1fr] gap-8 px-8 py-7">
            <div className="border-r border-[#e7e2d9] pr-8">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#29695b]">Explore</p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#00342b]">{openMenu}</h2>
              <p className="mt-3 text-sm leading-6 text-[#59635f]">Tools shaped around the way independent Indian hotels actually work.</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {navigation[openMenu].map((item) => {
                const Icon = item.icon;
                return (
                  <a key={item.title} href={item.href} onClick={() => setOpenMenu(null)} className="group rounded-lg border border-[#e0d7c6] p-4 transition hover:border-[#94d3c1] hover:bg-[#f9f3ea]">
                    <Icon className="h-5 w-5 text-[#29695b]" />
                    <p className="mt-4 font-semibold text-[#00342b]">{item.title}</p>
                    <p className="mt-1 text-sm leading-5 text-[#59635f]">{item.description}</p>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="border-t border-[#e7e2d9] bg-white px-5 py-5 shadow-xl md:hidden">
          <div className="grid gap-2">
            {Object.entries(navigation).map(([label, items]) => (
              <a key={label} href={items[0].href} onClick={() => setMobileOpen(false)} className="flex items-center justify-between border-b border-[#eee8df] py-3 font-semibold text-[#00342b]">
                {label}<ArrowRight className="h-4 w-4" />
              </a>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link href="/login" className="rounded-lg border border-[#00342b] px-4 py-3 text-center text-sm font-semibold text-[#00342b]">Log in</Link>
            <a href="mailto:sales@swagatos.app" className="rounded-lg bg-[#00342b] px-4 py-3 text-center text-sm font-semibold text-white">Book Demo</a>
          </div>
        </div>
      )}
    </header>
  );
}

function CommandCenter() {
  const [activeStep, setActiveStep] = useState(0);
  const current = bookingSteps[activeStep];

  return (
    <div id="demo" className="scroll-mt-28">
      <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {bookingSteps.map((step, index) => (
          <button
            key={step.label}
            type="button"
            onClick={() => setActiveStep(index)}
            className={cn(
              "rounded-lg border px-3 py-2.5 text-xs font-semibold transition sm:text-sm",
              activeStep === index
                ? "border-[#00342b] bg-[#00342b] text-white"
                : "border-[#bfc9c4] bg-white text-[#3f4945] hover:border-[#00342b]"
            )}
          >
            {index + 1}. {step.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 rounded-2xl bg-[#f9f3ea] p-4 shadow-[0_4px_16px_rgba(0,77,64,0.08)] md:p-6 lg:grid-cols-[1fr_0.86fr_1fr] lg:gap-6">
        <div className="flex min-h-[390px] flex-col overflow-hidden rounded-xl border border-[#bfc9c4] bg-white">
          <div className="flex items-center gap-3 bg-[#00342b] p-4 text-white">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#f3ede4] font-semibold text-[#00342b]">R</div>
            <div><p className="text-sm font-semibold">Rahul Sharma</p><p className="text-xs text-white/70">Online on WhatsApp</p></div>
            <MessageCircle className="ml-auto h-5 w-5 text-[#fed65b]" />
          </div>
          <div className="flex flex-1 flex-col gap-4 bg-[#efeae2] p-4">
            <div className="max-w-[82%] rounded-lg rounded-tl-none bg-white p-3 text-sm leading-6 shadow-sm">{current.guest}</div>
            <div className="ml-auto max-w-[82%] rounded-lg rounded-tr-none bg-[#d9fdd3] p-3 text-sm leading-6 shadow-sm">{current.reply}</div>
            <div className="mt-auto flex items-center gap-2 text-xs text-[#59635f]"><span className="h-2 w-2 rounded-full bg-[#29695b]" />Synced with hotel inventory</div>
          </div>
          <div className="flex gap-2 border-t border-[#bfc9c4] bg-white p-3">
            <div className="flex h-10 flex-1 items-center rounded-full bg-[#f9f3ea] px-4 text-sm text-[#707975]">Type a message...</div>
            <button type="button" onClick={() => setActiveStep((step) => Math.min(step + 1, bookingSteps.length - 1))} className="grid h-10 w-10 place-items-center rounded-full bg-[#00342b] text-white" aria-label="Advance demo"><Send className="h-4 w-4" /></button>
          </div>
        </div>

        <div className="flex min-h-[390px] flex-col justify-center rounded-xl border border-[#bfc9c4] bg-white p-7">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#29695b]">Live booking flow</p>
          <h3 className="mt-2 font-serif text-2xl font-bold text-[#00342b]">{current.title}</h3>
          <div className="relative mt-8 space-y-8 border-l-2 border-[#e7e2d9] pl-7">
            {bookingSteps.map((step, index) => (
              <button key={step.label} type="button" onClick={() => setActiveStep(index)} className="relative block text-left">
                <span className={cn("absolute -left-[37px] top-0.5 grid h-4 w-4 place-items-center rounded-full ring-4 ring-white", index <= activeStep ? "bg-[#00342b]" : "bg-[#e7e2d9]")} />
                <span className={cn("text-sm font-semibold", index === activeStep ? "text-[#735c00]" : index < activeStep ? "text-[#00342b]" : "text-[#707975]")}>{step.title}</span>
                {index === activeStep && <span className="mt-2 block w-fit rounded bg-[#ffe088] px-2 py-1 text-xs font-medium text-[#574500]">{current.status}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="flex min-h-[390px] flex-col rounded-xl border border-[#bfc9c4] bg-white p-6">
          <div className="flex items-start justify-between border-b border-[#bfc9c4] pb-4">
            <div><p className="font-serif text-2xl font-bold text-[#00342b]">Booking summary</p><p className="mt-1 text-xs text-[#707975]">BK-1024</p></div>
            <span className={cn("rounded-full px-2.5 py-1 text-xs font-bold", activeStep === 3 ? "bg-[#afefdd] text-[#00342b]" : "bg-[#ffe088] text-[#574500]")}>{current.status}</span>
          </div>
          <dl className="mt-5 space-y-4 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-[#59635f]">Guest</dt><dd className="font-medium">Rahul Sharma</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-[#59635f]">Room</dt><dd className="font-medium">{current.room}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-[#59635f]">Stay</dt><dd className="font-medium">{current.dates}</dd></div>
            <div className="flex justify-between gap-4 border-t border-dashed border-[#bfc9c4] pt-4"><dt className="font-bold text-[#00342b]">Total due</dt><dd className="text-lg font-bold text-[#00342b]">{current.total}</dd></div>
          </dl>
          <button type="button" onClick={() => setActiveStep(3)} className="mt-auto flex w-full items-center justify-center gap-2 rounded-lg bg-[#00342b] py-3 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(0,77,64,0.12)]">
            {activeStep === 3 ? <><Check className="h-4 w-4" /> Payment received</> : <><CreditCard className="h-4 w-4" /> Pay now</>}
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#29695b]">{eyebrow}</p>}
      <h2 className="font-serif text-3xl font-bold leading-tight text-[#00342b] sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-[#59635f]">{text}</p>
    </div>
  );
}

export function HomePage() {
  return (
    <div className="min-h-screen bg-[#fff9f0] text-[#1d1b16]">
      <Header />

      <main>
        <section className="px-5 pb-12 pt-12 sm:pt-16 lg:px-8 lg:pb-16">
          <div className="mx-auto max-w-[1280px]">
            <div className="mx-auto mb-10 max-w-3xl text-center lg:mb-12">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#94d3c1] bg-[#f9f3ea] px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-[#065043]"><Sparkles className="h-4 w-4" /> WhatsApp-first hotel operations</p>
              <h1 className="font-serif text-4xl font-bold leading-[1.08] text-[#00342b] sm:text-5xl lg:text-6xl">Turn WhatsApp enquiries into confirmed hotel bookings</h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#3f4945]">The complete command center for independent Indian hotels. Answer guests, collect payments, and keep inventory current from one calm workspace.</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a href="#demo" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#00342b] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(0,77,64,0.12)] transition hover:bg-[#004d40]">Try demo flow <ArrowRight className="h-4 w-4" /></a>
                <a href="mailto:sales@swagatos.app" className="inline-flex items-center justify-center rounded-lg border border-[#00342b] px-7 py-3.5 text-sm font-semibold text-[#00342b] transition hover:bg-[#f3ede4]">Book a hotel demo</a>
              </div>
            </div>

            <CommandCenter />

          </div>
        </section>

        <section id="journey" className="scroll-mt-24 border-y border-[#e7e2d9] bg-[#f9f3ea] px-5 py-14 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-[1280px]">
            <SectionHeading eyebrow="From hello to check-in" title="The complete booking journey" text="Every guest action becomes a visible operational step, so the front desk always knows what happens next." />
            <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {journey.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="relative rounded-xl border border-[#e0d7c6] bg-white p-5">
                    <div className={cn("grid h-11 w-11 place-items-center rounded-full", index === 3 ? "bg-[#ffe088] text-[#574500]" : index === 4 ? "bg-[#00342b] text-white" : "bg-[#afefdd] text-[#00342b]")}><Icon className="h-5 w-5" /></div>
                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.08em] text-[#707975]">0{index + 1}</p>
                    <h3 className="mt-1 font-serif text-xl font-bold text-[#00342b]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#59635f]">{item.text}</p>
                    {index < journey.length - 1 && <ArrowRight className="absolute -right-2.5 top-9 z-10 hidden h-5 w-5 rounded-full bg-[#f9f3ea] text-[#29695b] lg:block" />}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="suite" className="scroll-mt-24 px-5 py-14 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-[1080px]">
            <SectionHeading title="The SwagatOS suite" text="Start with the essentials, then add control as your property and team grow." />
            <div className="mt-9 grid items-stretch gap-5 md:grid-cols-3">
              {plans.map((plan) => {
                const Icon = plan.icon;
                return (
                  <article key={plan.name} className={cn("flex flex-col rounded-xl border p-6", plan.featured ? "border-[#00342b] bg-[#00342b] text-white shadow-[0_12px_28px_rgba(0,52,43,0.18)] md:-translate-y-3" : "border-[#bfc9c4] bg-white")}>
                    <div className="flex items-start justify-between">
                      <div className={cn("grid h-11 w-11 place-items-center rounded-lg", plan.featured ? "bg-white/10 text-[#ffe088]" : "bg-[#afefdd] text-[#00342b]")}><Icon className="h-5 w-5" /></div>
                      {plan.featured && <span className="rounded-full bg-[#ffe088] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#574500]">Most popular</span>}
                    </div>
                    <h3 className="mt-6 font-serif text-2xl font-bold">{plan.name}</h3>
                    <p className={cn("mt-2 min-h-16 text-sm leading-6", plan.featured ? "text-white/70" : "text-[#59635f]")}>{plan.note}</p>
                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feature) => <li key={feature} className="flex gap-2 text-sm"><Check className={cn("mt-0.5 h-4 w-4 shrink-0", plan.featured ? "text-[#ffe088]" : "text-[#29695b]")} />{feature}</li>)}
                    </ul>
                    <a href="mailto:sales@swagatos.app" className={cn("mt-8 rounded-lg border px-4 py-3 text-center text-sm font-semibold", plan.featured ? "border-[#ffe088] bg-[#ffe088] text-[#574500]" : "border-[#00342b] text-[#00342b]")}>{plan.featured ? "Get started" : "Explore plan"}</a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="hotel-work" className="scroll-mt-24 bg-white px-5 py-14 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-[1080px]">
            <SectionHeading eyebrow="Designed for real shifts" title="Built for hotel work" text="A day-in-the-life system that connects the guest, the front desk, and the owner." />
            <div className="mt-10 space-y-9">
              <div className="grid items-center gap-8 md:grid-cols-2">
                <div className="rounded-xl border border-[#e0d7c6] bg-[#f9f3ea] p-5 shadow-[0_4px_12px_rgba(0,77,64,0.06)]">
                  <div className="rounded-lg bg-white p-4"><div className="ml-auto w-fit rounded-lg rounded-tr-none bg-[#d9fdd3] px-4 py-3 text-sm">I would like to confirm the booking for tomorrow.</div><div className="mt-3 w-fit rounded-lg rounded-tl-none bg-[#f3ede4] px-4 py-3 text-sm">Your secure payment link is ready.</div></div>
                </div>
                <div><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#29695b]">01. The guest</p><h3 className="mt-2 font-serif text-3xl font-bold text-[#00342b]">Frictionless booking on WhatsApp</h3><p className="mt-4 leading-7 text-[#59635f]">Guests do not need another app or website. SwagatOS meets them in the conversation and turns intent into a confirmed stay.</p></div>
              </div>
              <div className="grid items-center gap-8 md:grid-cols-2">
                <div className="md:order-2 rounded-xl border border-[#e0d7c6] bg-[#f9f3ea] p-5 shadow-[0_4px_12px_rgba(0,77,64,0.06)]"><div className="grid grid-cols-2 gap-3"><div className="rounded-lg border border-[#bfc9c4] bg-white p-4 text-center"><p className="font-semibold">Room 101</p><span className="mt-2 inline-block rounded-full bg-[#afefdd] px-2 py-1 text-xs text-[#00342b]">Clean & ready</span></div><div className="rounded-lg border border-[#bfc9c4] bg-white p-4 text-center"><p className="font-semibold">Room 102</p><span className="mt-2 inline-block rounded-full bg-[#ffdad6] px-2 py-1 text-xs text-[#93000a]">Occupied</span></div></div><div className="mt-3 flex justify-between rounded-lg bg-white p-4 text-sm"><span>Today&apos;s arrivals</span><strong>12</strong></div></div>
                <div><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#735c00]">02. The front desk</p><h3 className="mt-2 font-serif text-3xl font-bold text-[#00342b]">A centralized command center</h3><p className="mt-4 leading-7 text-[#59635f]">Staff see room availability, payment links, booking status, and guest requests from a single operational view.</p></div>
              </div>
              <div className="grid items-center gap-8 md:grid-cols-2">
                <div className="rounded-xl border border-[#e0d7c6] bg-[#f9f3ea] p-5 shadow-[0_4px_12px_rgba(0,77,64,0.06)]"><div className="rounded-lg bg-white p-5"><div className="flex justify-between text-sm"><span>Revenue this month</span><span className="font-semibold text-[#29695b]">+14.2%</span></div><div className="mt-6 flex h-24 items-end gap-2"><span className="h-[35%] flex-1 bg-[#afefdd]" /><span className="h-[52%] flex-1 bg-[#94d3c1]" /><span className="h-[47%] flex-1 bg-[#afefdd]" /><span className="h-[72%] flex-1 bg-[#94d3c1]" /><span className="h-full flex-1 bg-[#00342b]" /></div></div></div>
                <div><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#29695b]">03. The owner</p><h3 className="mt-2 font-serif text-3xl font-bold text-[#00342b]">Clarity and control anywhere</h3><p className="mt-4 leading-7 text-[#59635f]">Track daily revenue, occupancy, payments, and team activity without waiting for an end-of-day spreadsheet.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="support" className="scroll-mt-24 bg-[#00342b] px-5 py-14 text-white lg:px-8 lg:py-16">
          <div className="mx-auto max-w-[1080px]">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">Trusted by Indian hoteliers</h2>
              <p className="mt-4 text-base leading-7 text-white/70">Built around the speed, language, and payment habits of independent properties.</p>
            </div>
            <div className="mt-9 grid gap-5 md:grid-cols-2">
              <blockquote className="rounded-xl bg-[#065043] p-6"><p className="font-serif text-xl leading-8">“Direct booking follow-ups used to disappear across shifts. Now every enquiry has a clear next action.”</p><footer className="mt-6 text-sm text-white/70"><strong className="text-white">Amit Kumar</strong><br />Owner, The Heritage Palace</footer></blockquote>
              <blockquote className="rounded-xl bg-[#065043] p-6"><p className="font-serif text-xl leading-8">“The front desk learned it in a day. Payment reminders alone have saved hours each week.”</p><footer className="mt-6 text-sm text-white/70"><strong className="text-white">Sneha Patel</strong><br />General Manager, Oceanview Resort</footer></blockquote>
            </div>
            <div className="mt-6 flex flex-col gap-4 rounded-xl bg-[#fff9f0] p-6 text-[#1d1b16] sm:flex-row sm:items-center sm:justify-between"><div className="flex items-start gap-3"><Headphones className="mt-1 h-5 w-5 text-[#29695b]" /><div><p className="font-semibold text-[#00342b]">Regional onboarding and support</p><p className="mt-1 text-sm text-[#59635f]">English, Hindi, Marathi, Gujarati, and more as we expand.</p></div></div><a href="mailto:support@swagatos.app" className="rounded-lg border border-[#00342b] px-5 py-3 text-center text-sm font-semibold text-[#00342b]">Talk to our team</a></div>
          </div>
        </section>

        <section className="px-5 py-14 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-3xl text-center"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#29695b]">Ready for a calmer shift?</p><h2 className="mt-4 font-serif text-4xl font-bold text-[#00342b] sm:text-5xl">Run your hotel from one command center.</h2><p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-[#59635f]">See how SwagatOS fits your property, team, and current booking workflow.</p><a href="mailto:sales@swagatos.app" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#00342b] px-7 py-3.5 text-sm font-semibold text-white">Book a hotel demo <ArrowRight className="h-4 w-4" /></a></div>
        </section>
      </main>

      <footer className="border-t border-[#e7e2d9] bg-[#f9f3ea] px-5 py-10 lg:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"><div><Link href="/" className="flex items-center gap-2 text-[#00342b]"><Image src="/brand/swagatos-icon-light.svg" alt="" width={30} height={30} /><span className="font-serif text-xl font-bold">Swagat platform</span></Link><p className="mt-3 max-w-sm text-sm leading-6 text-[#59635f]">WhatsApp-first hotel operations for independent Indian hospitality.</p></div><div className="flex gap-6 text-sm text-[#59635f]"><Link href="/login">Log in</Link><a href="#suite">Products</a><a href="mailto:sales@swagatos.app">Contact</a></div></div>
      </footer>
    </div>
  );
}
