import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { PrintButton } from "./_print-button";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function ReceiptPage({ params }: Props) {
  const { id } = await params;

  const receipt = await prisma.receipt.findUnique({ where: { id } });
  if (!receipt) return notFound();

  return (
    <div className="min-h-screen bg-background">
      {/* Toolbar (hidden on print) */}
      <div className="print:hidden sticky top-0 z-10 flex items-center gap-3 border-b border-border bg-surface px-6 py-3 shadow-sm">
        <Link
          href={`/bookings`}
          className="flex items-center gap-1.5 text-sm font-medium text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
        <span className="font-mono text-sm text-muted">{receipt.receiptCode}</span>
        <div className="ml-auto">
          <PrintButton />
        </div>
      </div>

      {/* Receipt HTML */}
      <div
        className="mx-auto max-w-3xl p-6"
        dangerouslySetInnerHTML={{ __html: receipt.htmlContent }}
      />
    </div>
  );
}
