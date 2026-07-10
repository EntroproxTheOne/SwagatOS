import { Lock, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { StatusChip } from "@/components/ui/status-chip";

type ModuleConfig = {
  name: string;
  tagline: string;
  description: string;
  color: string;
};

const MODULES: Record<string, ModuleConfig> = {
  setu: {
    name: "Swagat Setu",
    tagline: "Connect hotel inventory across every booking channel.",
    description:
      "Swagat Setu syncs your room inventory and rates in real-time across OTAs like MakeMyTrip, Goibibo, Booking.com, and Airbnb — eliminating double bookings and manual rate updates forever. One dashboard, every channel.",
    color: "from-teal-700 to-teal-500",
  },
  direct: {
    name: "Swagat Direct",
    tagline: "Win direct bookings without OTA dependency.",
    description:
      "Swagat Direct gives your hotel a branded booking engine that captures reservations directly from your social media links, Google Business profile, and WhatsApp — at zero commission. Own your guest relationships from day one.",
    color: "from-amber-700 to-amber-500",
  },
  reception: {
    name: "Swagat Reception",
    tagline: "Lightweight front-desk management for independent properties.",
    description:
      "Swagat Reception brings digital check-in, room assignment, housekeeping status, and a night-audit log to your front desk team — without expensive hardware or complex training. Purpose-built for Indian independent hotels.",
    color: "from-indigo-700 to-indigo-500",
  },
  drishti: {
    name: "Swagat Drishti",
    tagline: "Insights that lead to better hotel decisions.",
    description:
      "Swagat Drishti transforms your booking, payment, and inventory data into actionable revenue intelligence — occupancy trends, channel performance, ADR analysis, and demand forecasting — so you can price and market with confidence.",
    color: "from-violet-700 to-violet-500",
  },
  bhoj: {
    name: "Swagat Bhoj",
    tagline: "Restaurant and room-service POS for hotels.",
    description:
      "Swagat Bhoj handles dining orders from your restaurant floor, rooftop, and in-room service from a single tablet — syncing charges directly to guest folios and generating end-of-day F&B reports automatically.",
    color: "from-orange-700 to-orange-500",
  },
  sites: {
    name: "Swagat Sites",
    tagline: "Launch a hotel website with direct booking built in.",
    description:
      "Swagat Sites generates a fast, SEO-ready hotel website with a live availability calendar and integrated direct booking — no coding, no web agency, no monthly platform fees. Your property online in under an hour.",
    color: "from-emerald-700 to-emerald-500",
  },
};

type Props = { params: Promise<{ module: string }> };

export default async function ComingSoonPage({ params }: Props) {
  const { module: slug } = await params;
  const mod = MODULES[slug];

  if (!mod) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-4 text-center">
        <p className="text-lg font-semibold text-muted">Module not found.</p>
        <Link href="/dashboard">
          <Button variant="outline">Back to Dashboard</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-full max-w-xl space-y-8">
        {/* Icon */}
        <div className={`mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${mod.color} shadow-lg`}>
          <Lock className="h-9 w-9 text-white" />
        </div>

        {/* Badge */}
        <div className="flex justify-center">
          <div className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-muted">
            <Clock className="h-4 w-4 text-accent" />
            Coming Soon — SwagatOS Roadmap
          </div>
        </div>

        {/* Module name */}
        <div>
          <h1 className="text-4xl font-bold text-foreground">{mod.name}</h1>
          <p className="mt-3 text-lg font-medium text-muted">{mod.tagline}</p>
        </div>

        {/* Description */}
        <p className="text-base leading-relaxed text-muted">{mod.description}</p>

        {/* Status */}
        <div className="flex justify-center gap-3">
          <StatusChip label="On Roadmap" tone="info" />
          <StatusChip label="Not yet available" tone="neutral" />
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href="/dashboard">
            <Button variant="primary">
              Back to Dashboard <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/bookings">
            <Button variant="outline">Manage Bookings</Button>
          </Link>
        </div>

        {/* Roadmap note */}
        <p className="text-xs text-muted">
          SwagatOS is being built in phases. Each module in the Suite Roadmap is planned and being actively developed.
          You&apos;ll be notified when {mod.name} becomes available for your property.
        </p>
      </div>
    </div>
  );
}
