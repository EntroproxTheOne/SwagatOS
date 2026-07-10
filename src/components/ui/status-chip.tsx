import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  success: "bg-[#e7f6ee] text-[#176b4d]",
  warning: "bg-[#fff2d8] text-[#8a5600]",
  danger: "bg-[#fde7e7] text-[#9b2c2c]",
  neutral: "bg-[#ecebea] text-[#4c5350]",
  info: "bg-[#e8f0fe] text-[#1d4ed8]",
  primary: "bg-primary-soft/40 text-primary",
};

export function StatusChip({
  label,
  tone = "neutral",
  className,
}: {
  label: string;
  tone?: keyof typeof styles;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
        styles[tone],
        className
      )}
    >
      {label}
    </span>
  );
}

export function bookingStatusTone(status: string) {
  switch (status) {
    case "CONFIRMED":
    case "COMPLETED":
    case "PAID":
    case "AVAILABLE":
      return "success" as const;
    case "PENDING_PAYMENT":
    case "PENDING":
    case "LOW":
      return "warning" as const;
    case "CANCELLED":
    case "FAILED":
    case "SOLD_OUT":
      return "danger" as const;
    case "BLOCKED":
    case "CLOSED":
    case "DRAFT":
      return "neutral" as const;
    default:
      return "neutral" as const;
  }
}

export function prettyStatus(status: string) {
  return status
    .toLowerCase()
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
