import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  success: "bg-[#afefdd] text-[#00342b]",
  warning: "bg-[#ffe088] text-[#574500]",
  danger: "bg-[#ffdad6] text-[#93000a]",
  neutral: "bg-[#e7e2d9] text-[#3f4945]",
  info: "bg-[#dcebe6] text-[#065043]",
  primary: "bg-[#d5f2e9] text-[#00342b]",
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
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.04em]",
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
