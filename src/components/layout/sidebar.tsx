"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarCheck2,
  BedDouble,
  CalendarRange,
  CreditCard,
  BookOpen,
  MessageCircle,
  Settings,
  Network,
  Globe2,
  ConciergeBell,
  LineChart,
  UtensilsCrossed,
  LayoutTemplate,
  Lock,
} from "lucide-react";
import { cn } from "@/lib/utils";

const liveNav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/bookings", label: "Bookings", icon: CalendarCheck2 },
  { href: "/products", label: "Products", icon: BedDouble },
  { href: "/inventory", label: "Inventory & Rates", icon: CalendarRange },
  { href: "/payments", label: "Payments", icon: CreditCard },
  { href: "/knowledge-base", label: "Knowledge Base", icon: BookOpen },
  { href: "/whatsapp", label: "WhatsApp Flow", icon: MessageCircle },
  { href: "/settings", label: "Settings", icon: Settings },
];

const comingSoonNav = [
  { href: "/coming-soon/setu", label: "Channel Manager", icon: Network, module: "Swagat Setu" },
  { href: "/coming-soon/direct", label: "Direct Booking", icon: Globe2, module: "Swagat Direct" },
  { href: "/coming-soon/reception", label: "Front Desk", icon: ConciergeBell, module: "Swagat Reception" },
  { href: "/coming-soon/drishti", label: "Insights", icon: LineChart, module: "Swagat Drishti" },
  { href: "/coming-soon/bhoj", label: "Restaurant POS", icon: UtensilsCrossed, module: "Swagat Bhoj" },
  { href: "/coming-soon/sites", label: "Website", icon: LayoutTemplate, module: "Swagat Sites" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-[#29695b] bg-[#00342b] text-white">
      <div className="border-b border-white/10 px-5 py-4">
        <Link href="/" className="flex items-center gap-3 transition hover:opacity-80">
          <Image src="/brand/swagatos-icon-light.svg" alt="SwagatOS" width={36} height={36} className="h-9 w-9 rounded-md bg-[#fff9f0]" />
          <div>
            <div className="font-serif text-lg font-bold text-white">SwagatOS</div>
            <div className="text-xs text-[#94d3c1]">Hotel command center</div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="mb-2 px-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#94d3c1]">
          Operations
        </div>
        <ul className="space-y-1">
          {liveNav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition",
                    active
                      ? "bg-[#fff9f0] font-semibold text-[#00342b] shadow-sm"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mb-2 mt-6 px-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#94d3c1]">
          Suite Roadmap
        </div>
        <ul className="space-y-1">
          {comingSoonNav.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition",
                    active
                      ? "bg-[#ffe088] text-[#574500]"
                      : "text-white/55 hover:bg-white/10 hover:text-white/85"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="flex-1">{item.label}</span>
                  <Lock className="h-3.5 w-3.5 opacity-60" />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="rounded-lg border border-white/10 bg-white/5 p-3">
          <div className="text-sm font-semibold text-white">Need help?</div>
          <div className="mt-1 text-xs leading-5 text-[#94d3c1]">Regional onboarding and hotel support.</div>
        </div>
      </div>
    </aside>
  );
}
