"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { StatusChip } from "@/components/ui/status-chip";
import { PageSkeleton } from "@/components/ui/skeleton";
import { api } from "@/lib/client-api";
import { Plus, ChevronDown, ChevronUp } from "lucide-react";

type KbItem = {
  id: string;
  question: string;
  answer: string;
  language: string;
  category: string;
  active: boolean;
  updatedAt: string;
};

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "mr", label: "मराठी" },
];

const CATEGORIES = ["General", "Rooms", "Amenities", "Policies", "Dining", "Location", "Booking", "Other"];

export default function KnowledgeBasePage() {
  const router = useRouter();
  const [items, setItems] = useState<KbItem[]>([]);
  const [lang, setLang] = useState("en");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  const [form, setForm] = useState({
    question: "",
    answer: "",
    language: "en",
    category: "General",
    active: true,
  });

  const showToast = (msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    let alive = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    const params = new URLSearchParams({ language: lang });
    if (category !== "All") params.set("category", category);
    api<KbItem[]>(`/kb?${params}`)
      .then((d) => { if (alive) setItems(d); })
      .catch(() => { if (alive) setItems([]); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [lang, category]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const item = await api<KbItem>("/kb", {
        method: "POST",
        body: JSON.stringify({ ...form, language: lang }),
      });
      setItems((prev) => [item, ...prev]);
      setForm({ question: "", answer: "", language: lang, category: "General", active: true });
      setAddOpen(false);
      showToast("FAQ added.");
      router.refresh();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Failed", false);
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (item: KbItem) => {
    try {
      const updated = await api<KbItem>(`/kb/${item.id}`, {
        method: "PATCH",
        body: JSON.stringify({ active: !item.active }),
      });
      setItems((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
      router.refresh();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Failed", false);
    }
  };

  const grouped = items.reduce<Record<string, KbItem[]>>((acc, item) => {
    acc[item.category] = [...(acc[item.category] ?? []), item];
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 rounded-lg px-4 py-3 text-sm font-semibold shadow-xl ${toast.ok ? "bg-primary text-white" : "bg-danger text-white"}`}>
          {toast.msg}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Knowledge Base</h1>
          <p className="text-sm text-muted">FAQs and answers your WhatsApp bot uses to respond to guests.</p>
        </div>
        <Button onClick={() => setAddOpen(true)}>
          <Plus className="h-4 w-4" /> Add FAQ
        </Button>
      </div>

      {/* Language tabs */}
      <div className="flex gap-1 rounded-lg border border-border bg-surface p-1">
        {LANGUAGES.map((l) => (
          <button
            key={l.code}
            onClick={() => setLang(l.code)}
            className={`flex-1 rounded-md px-4 py-2 text-sm font-semibold transition ${
              lang === l.code ? "bg-primary text-white" : "text-muted hover:bg-surface-muted"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        {["All", ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              category === c
                ? "bg-accent text-accent-fg"
                : "border border-border bg-surface text-muted hover:bg-surface-muted"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center text-sm text-muted py-12">Loading FAQs…</div>
      ) : items.length === 0 ? (
        <Card className="py-10 text-center text-sm text-muted">
          No FAQs found. Add your first one with the button above.
        </Card>
      ) : (
        <div className="space-y-5">
          {Object.entries(grouped).map(([cat, catItems]) => (
            <div key={cat}>
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">{cat}</h3>
              <div className="space-y-2">
                {catItems.map((item) => (
                  <Card key={item.id} className="p-0">
                    <div
                      className="flex cursor-pointer items-center justify-between px-5 py-4"
                      onClick={() => setExpanded(expanded === item.id ? null : item.id)}
                    >
                      <div className="flex items-center gap-3">
                        <StatusChip
                          label={item.active ? "Active" : "Inactive"}
                          tone={item.active ? "success" : "neutral"}
                        />
                        <span className="text-sm font-semibold text-foreground">{item.question}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          size="sm"
                          variant={item.active ? "outline" : "ghost"}
                          onClick={(e) => { e.stopPropagation(); toggleActive(item); }}
                        >
                          {item.active ? "Deactivate" : "Activate"}
                        </Button>
                        {expanded === item.id ? (
                          <ChevronUp className="h-4 w-4 text-muted" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-muted" />
                        )}
                      </div>
                    </div>
                    {expanded === item.id && (
                      <div className="border-t border-border bg-surface-muted/40 px-5 py-4">
                        <p className="text-sm text-foreground whitespace-pre-wrap">{item.answer}</p>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add FAQ modal */}
      {addOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-xl border border-border bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="text-base font-bold">Add FAQ</h2>
              <button onClick={() => setAddOpen(false)} className="rounded-md p-1 hover:bg-surface-muted text-muted text-lg leading-none">×</button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4 p-6">
              <div>
                <Label htmlFor="kb-lang">Language</Label>
                <Select id="kb-lang" value={form.language} onChange={(e) => setForm((f) => ({ ...f, language: e.target.value }))}>
                  {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
                </Select>
              </div>
              <div>
                <Label htmlFor="kb-cat">Category</Label>
                <Select id="kb-cat" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </Select>
              </div>
              <div>
                <Label htmlFor="kb-q">Question</Label>
                <Input id="kb-q" value={form.question} onChange={(e) => setForm((f) => ({ ...f, question: e.target.value }))} required placeholder="What time is check-in?" />
              </div>
              <div>
                <Label htmlFor="kb-a">Answer</Label>
                <Textarea id="kb-a" value={form.answer} onChange={(e) => setForm((f) => ({ ...f, answer: e.target.value }))} required placeholder="Check-in is at 2 PM…" />
              </div>
              <div className="flex justify-end gap-2 pt-1">
                <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={saving}>{saving ? "Adding…" : "Add FAQ"}</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
