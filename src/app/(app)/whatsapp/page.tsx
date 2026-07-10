"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusChip, bookingStatusTone, prettyStatus } from "@/components/ui/status-chip";
import { formatINR, formatDate } from "@/lib/utils";
import { api } from "@/lib/client-api";
import { Send, MessageCircle, Check, CreditCard, Link2 } from "lucide-react";

type Message = { id: string; role: string; content: string; createdAt: string };

type BookingInConversation = {
  id: string;
  bookingCode: string;
  guestName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  amount: number;
  bookingStatus: string;
  paymentStatus: string;
  items: Array<{ product: { name: string } }>;
  payments: Array<{ id: string; status: string; paymentLink: string | null }>;
};

type Conversation = {
  id: string;
  guestName: string | null;
  guestPhone: string;
  language: string;
  stage: string;
  checkIn: string | null;
  checkOut: string | null;
  guests: number | null;
  updatedAt: string;
  messages: Message[];
  bookings: BookingInConversation[];
};

const STAGES = ["enquiry", "collecting_dates", "suggesting", "payment_pending", "confirmed"];

const STAGE_LABELS: Record<string, string> = {
  enquiry: "Enquiry",
  collecting_dates: "Collecting Dates",
  suggesting: "Room Suggested",
  payment_pending: "Payment Pending",
  confirmed: "Confirmed",
};

function normalizeStage(stage: string): string {
  if (stage === "availability" || stage === "intent") return "suggesting";
  if (stage === "created" || stage === "payment") return "payment_pending";
  if (stage === "confirmation") return "confirmed";
  return stage;
}

function stageIndex(stage: string): number {
  return STAGES.indexOf(normalizeStage(stage));
}

export default function WhatsAppPage() {
  const router = useRouter();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selected, setSelected] = useState<Conversation | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchConversations = () => {
    api<Conversation[]>("/whatsapp/demo-message")
      .then((convs) => {
        setConversations(convs);
        if (!selected && convs.length > 0) setSelected(convs[0]);
        else if (selected) {
          const updated = convs.find((c) => c.id === selected.id);
          if (updated) setSelected(updated);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchConversations(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selected?.messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSending(true);
    try {
      const updated = await api<Conversation>("/whatsapp/demo-message", {
        method: "POST",
        body: JSON.stringify({
          conversationId: selected?.id,
          guestPhone: selected?.guestPhone ?? "+91 99999 00000",
          guestName: selected?.guestName ?? undefined,
          message: message.trim(),
          language: selected?.language ?? "en",
        }),
      });
      setMessage("");
      setSelected(updated);
      setConversations((prev) =>
        prev.map((c) => (c.id === updated.id ? updated : c)).sort(
          (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        )
      );
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Failed to send", false);
    } finally {
      setSending(false);
    }
  };

  const booking = selected?.bookings?.[0] ?? null;
  const pendingPayment = booking?.payments?.find((p) => p.status === "PENDING") ?? null;

  const doAction = async (key: string, fn: () => Promise<void>) => {
    setActionLoading(key);
    try { await fn(); }
    catch (e) { showToast(e instanceof Error ? e.message : "Failed", false); }
    finally { setActionLoading(null); }
  };

  const generateCheckoutLink = () =>
    doAction("link", async () => {
      if (!booking) return;
      const pmt = await api<{ paymentLink: string }>("/payments/create-link", {
        method: "POST",
        body: JSON.stringify({ bookingId: booking.id }),
      });
      showToast(`Link: ${pmt.paymentLink}`);
      fetchConversations();
      router.refresh();
    });

  const markPaid = () =>
    doAction("paid", async () => {
      if (!booking) return;
      if (pendingPayment) {
        await api(`/payments/${pendingPayment.id}`, {
          method: "PATCH",
          body: JSON.stringify({ status: "PAID", method: "Manual" }),
        });
      }
      await api(`/bookings/${booking.id}`, {
        method: "PATCH",
        body: JSON.stringify({ paymentStatus: "PAID", bookingStatus: "CONFIRMED" }),
      });
      showToast("Marked as paid.");
      fetchConversations();
      router.refresh();
    });

  const sendConfirmation = () =>
    doAction("confirm", async () => {
      if (!booking) return;
      await api(`/bookings/${booking.id}`, {
        method: "PATCH",
        body: JSON.stringify({ confirmationSent: true, bookingStatus: "CONFIRMED" }),
      });
      showToast("Confirmation sent.");
      fetchConversations();
      router.refresh();
    });

  const curIdx = stageIndex(selected?.stage ?? "enquiry");

  return (
    <div className="flex h-full flex-col space-y-4">
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 max-w-sm rounded-lg px-4 py-3 text-sm font-semibold shadow-xl ${toast.ok ? "bg-primary text-white" : "bg-danger text-white"}`}>
          {toast.msg}
        </div>
      )}

      <div>
        <h1 className="text-2xl font-bold text-foreground">WhatsApp Flow</h1>
        <p className="text-sm text-muted">Live WhatsApp conversation simulator with AI bot.</p>
      </div>

      <div className="grid flex-1 gap-4" style={{ gridTemplateColumns: "240px 1fr 280px", minHeight: 0, height: "calc(100vh - 200px)" }}>
        {/* Left — conversation list */}
        <Card className="flex flex-col overflow-hidden p-0">
          <div className="border-b border-border px-4 py-3">
            <div className="text-sm font-bold text-foreground">Conversations</div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="p-4 text-sm text-muted">Loading…</div>
            ) : conversations.length === 0 ? (
              <div className="p-4 text-sm text-muted">No conversations yet. Send a message to start.</div>
            ) : (
              conversations.map((conv) => {
                const lastMsg = conv.messages[conv.messages.length - 1];
                const active = selected?.id === conv.id;
                return (
                  <button
                    key={conv.id}
                    onClick={() => setSelected(conv)}
                    className={`w-full border-b border-border px-4 py-3 text-left transition hover:bg-surface-muted ${active ? "bg-primary/5 border-l-2 border-l-primary" : ""}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                        {(conv.guestName ?? conv.guestPhone).charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-foreground">
                          {conv.guestName ?? conv.guestPhone}
                        </div>
                        <div className="truncate text-xs text-muted">
                          {lastMsg?.content.slice(0, 40) ?? conv.guestPhone}
                        </div>
                      </div>
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <StatusChip label={STAGE_LABELS[normalizeStage(conv.stage)] ?? conv.stage} tone="info" className="text-[10px] py-0.5 px-2" />
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </Card>

        {/* Middle — timeline + chat */}
        <Card className="flex flex-col overflow-hidden p-0">
          {!selected ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 text-muted">
              <MessageCircle className="h-10 w-10 opacity-30" />
              <p className="text-sm">Select a conversation to view</p>
            </div>
          ) : (
            <>
              {/* Stage timeline */}
              <div className="border-b border-border px-5 py-4">
                <div className="flex items-center gap-0">
                  {STAGES.map((stage, i) => {
                    const done = i <= curIdx;
                    const current = i === curIdx;
                    return (
                      <div key={stage} className="flex flex-1 items-center">
                        <div className="flex flex-col items-center">
                          <div
                            className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition ${
                              done ? "bg-primary text-white" : "border-2 border-border bg-surface text-muted"
                            } ${current ? "ring-2 ring-primary/30" : ""}`}
                          >
                            {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
                          </div>
                          <div className={`mt-1 text-[10px] font-semibold whitespace-nowrap ${done ? "text-primary" : "text-muted"}`}>
                            {STAGE_LABELS[stage]}
                          </div>
                        </div>
                        {i < STAGES.length - 1 && (
                          <div className={`mb-4 h-0.5 flex-1 ${i < curIdx ? "bg-primary" : "bg-border"}`} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-3 px-4 py-4">
                {selected.messages.map((msg) => {
                  const isGuest = msg.role === "GUEST";
                  return (
                    <div key={msg.id} className={`flex ${isGuest ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                          isGuest
                            ? "rounded-tr-sm bg-primary text-white"
                            : msg.role === "STAFF"
                            ? "rounded-tl-sm bg-accent text-accent-fg"
                            : "rounded-tl-sm bg-surface-muted text-foreground border border-border"
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                        <div className={`mt-1 text-right text-[10px] ${isGuest ? "text-white/70" : "text-muted"}`}>
                          {new Date(msg.createdAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Message input */}
              <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-border p-3">
                <input
                  className="flex-1 rounded-full border border-border bg-surface px-4 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="Type a message as guest…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <Button type="submit" size="sm" disabled={sending || !message.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </>
          )}
        </Card>

        {/* Right — booking summary */}
        <Card className="flex flex-col overflow-y-auto p-4">
          <div className="text-sm font-bold text-foreground mb-3">Booking Summary</div>
          {!selected ? (
            <div className="text-sm text-muted">Select a conversation.</div>
          ) : !booking ? (
            <div className="flex flex-col gap-3">
              <div className="rounded-lg border border-border bg-surface-muted/50 p-4 text-center text-sm text-muted">
                No booking linked yet. Continue the conversation to create one.
              </div>
              {selected.checkIn && (
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Check-in</span>
                    <span className="font-medium">{formatDate(selected.checkIn)}</span>
                  </div>
                  {selected.checkOut && (
                    <div className="flex justify-between">
                      <span className="text-muted">Check-out</span>
                      <span className="font-medium">{formatDate(selected.checkOut)}</span>
                    </div>
                  )}
                  {selected.guests && (
                    <div className="flex justify-between">
                      <span className="text-muted">Guests</span>
                      <span className="font-medium">{selected.guests}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {/* Guest */}
              <div className="rounded-lg border border-border bg-surface-muted/30 p-3 text-sm">
                <div className="font-semibold text-foreground">{booking.guestName}</div>
                <div className="font-mono text-xs text-muted">{booking.bookingCode}</div>
              </div>

              {/* Stay */}
              <div className="space-y-2 text-sm">
                {[
                  ["Product", booking.items[0]?.product.name ?? "—"],
                  ["Check-in", formatDate(booking.checkIn)],
                  ["Check-out", formatDate(booking.checkOut)],
                  ["Guests", String(booking.guests)],
                  ["Amount", formatINR(booking.amount)],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-muted">{k}</span>
                    <span className="font-medium">{v}</span>
                  </div>
                ))}
              </div>

              {/* Status */}
              <div className="flex flex-wrap gap-1.5">
                <StatusChip label={prettyStatus(booking.bookingStatus)} tone={bookingStatusTone(booking.bookingStatus)} />
                <StatusChip label={prettyStatus(booking.paymentStatus)} tone={bookingStatusTone(booking.paymentStatus)} />
              </div>

              {/* Payment link */}
              {pendingPayment?.paymentLink && (
                <a
                  href={pendingPayment.paymentLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-xs text-primary underline"
                >
                  {pendingPayment.paymentLink}
                </a>
              )}

              {/* Actions */}
              <div className="space-y-2 border-t border-border pt-3">
                <Button
                  className="w-full justify-start text-xs"
                  size="sm"
                  variant="accent"
                  onClick={generateCheckoutLink}
                  disabled={actionLoading === "link"}
                >
                  <Link2 className="h-3.5 w-3.5" />
                  {actionLoading === "link" ? "Creating…" : "Generate Checkout Link"}
                </Button>
                {booking.paymentStatus !== "PAID" && (
                  <Button
                    className="w-full justify-start text-xs"
                    size="sm"
                    variant="outline"
                    onClick={markPaid}
                    disabled={actionLoading === "paid"}
                  >
                    <CreditCard className="h-3.5 w-3.5" />
                    {actionLoading === "paid" ? "Updating…" : "Mark as Paid"}
                  </Button>
                )}
                <Button
                  className="w-full justify-start text-xs"
                  size="sm"
                  variant="primary"
                  onClick={sendConfirmation}
                  disabled={actionLoading === "confirm"}
                >
                  <Check className="h-3.5 w-3.5" />
                  {actionLoading === "confirm" ? "Sending…" : "Send Confirmation"}
                </Button>
                <a href={`/bookings/${booking.id}`} className="block">
                  <Button className="w-full justify-start text-xs" size="sm" variant="ghost">
                    View Full Booking →
                  </Button>
                </a>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
