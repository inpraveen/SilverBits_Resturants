"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard,
  ChefHat,
  BookOpenText,
  LogOut,
  RefreshCw,
  Plus,
  TrendingUp,
  PoundSterling,
  ReceiptText,
  BadgePercent,
  AlertTriangle,
  Loader2,
  Globe,
  QrCode,
  MonitorSmartphone,
} from "lucide-react";
import Logo from "@/components/Logo";

/* ── Types mirrored from lib/portal-db.ts ── */
type MenuItem = { id: number; name: string; category: string; price_p: number; stock: number; active: 0 | 1 };
type Order = { id: number; channel: string; table_no: string | null; status: "new" | "preparing" | "ready" | "served"; total_p: number; created_at: string; items?: string };
type Summary = { todayOrders: number; todayRevenue_p: number; aov_p: number; commissionSaved_p: number; hourly: { h: string; rev: number }[]; top: { name: string; sold: number }[]; lowStock: { id: number; name: string; stock: number }[] };

const gbp = (p: number) => `£${(p / 100).toFixed(2)}`;
const NEXT_STATUS: Record<string, Order["status"]> = { new: "preparing", preparing: "ready", ready: "served" };
const STATUS_STYLE: Record<string, string> = {
  new: "bg-accent text-white",
  preparing: "bg-amber text-white",
  ready: "bg-basil text-white",
  served: "bg-ink/10 text-ink-soft",
};
const CHANNEL_ICON = { online: Globe, table: QrCode, terminal: MonitorSmartphone } as const;

type Tab = "overview" | "orders" | "menu";

export default function Portal() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [summary, setSummary] = useState<Summary | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<number | "new" | null>(null);
  const [draft, setDraft] = useState({ name: "", category: "Mains", price: "", stock: "" });

  const load = useCallback(async () => {
    const res = await fetch("/api/portal/summary").catch(() => null);
    if (!res || res.status === 401) {
      router.replace("/portal/login");
      return;
    }
    const data = await res.json();
    setSummary(data.summary);
    setOrders(data.orders);
    setMenu(data.menu);
    setLoading(false);
  }, [router]);

  useEffect(() => {
    load();
    const t = setInterval(load, 10000); // keep the kitchen queue live
    return () => clearInterval(t);
  }, [load]);

  async function advance(o: Order) {
    const status = NEXT_STATUS[o.status];
    if (!status) return;
    setOrders((prev) => prev.map((x) => (x.id === o.id ? { ...x, status } : x)));
    await fetch("/api/portal/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: o.id, status }),
    });
    load();
  }

  async function saveItem(id: number, patch: Partial<MenuItem>) {
    setSaving(id);
    const res = await fetch("/api/portal/menu", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    if (res.ok) setMenu((await res.json()).menu);
    setSaving(null);
  }

  async function addItem(e: React.FormEvent) {
    e.preventDefault();
    setSaving("new");
    const res = await fetch("/api/portal/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: draft.name,
        category: draft.category,
        price_p: Math.round(parseFloat(draft.price || "0") * 100),
        stock: parseInt(draft.stock || "0", 10),
      }),
    });
    if (res.ok) {
      setMenu((await res.json()).menu);
      setDraft({ name: "", category: "Mains", price: "", stock: "" });
    }
    setSaving(null);
  }

  async function signOut() {
    await fetch("/api/portal/auth", { method: "DELETE" });
    router.replace("/portal/login");
  }

  const activeOrders = useMemo(() => orders.filter((o) => o.status !== "served"), [orders]);
  const maxHourRev = useMemo(() => Math.max(1, ...(summary?.hourly.map((h) => h.rev) ?? [1])), [summary]);
  const categories = useMemo(() => [...new Set(menu.map((m) => m.category))], [menu]);

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-paper">
        <Loader2 className="h-8 w-8 animate-spin text-accent" aria-label="Loading portal" />
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "orders", label: `Live Orders (${activeOrders.length})`, icon: ChefHat },
    { id: "menu", label: "Menu & Inventory", icon: BookOpenText },
  ];

  return (
    <div className="min-h-dvh bg-paper">
      {/* Portal header */}
      <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="hidden rounded-full bg-ink/[0.05] px-3 py-1 text-xs font-semibold text-ink-soft sm:inline">
              Owner Portal — Osteria Lumina
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={load}
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-ink/[0.05] hover:text-ink cursor-pointer"
              aria-label="Refresh data"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink/30 cursor-pointer"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>
        {/* Tabs */}
        <nav aria-label="Portal sections" className="mx-auto flex max-w-7xl gap-1 px-5 pb-3 sm:px-8">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                tab === t.id ? "text-white" : "text-ink-soft hover:text-ink hover:bg-ink/[0.04]"
              }`}
            >
              {tab === t.id && (
                <motion.span layoutId="portal-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.25 }} />
              )}
              <t.icon className="relative h-4 w-4" />
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <AnimatePresence mode="wait">
          {/* ── OVERVIEW ── */}
          {tab === "overview" && summary && (
            <motion.div key="ov" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { icon: PoundSterling, label: "Today's revenue", value: gbp(summary.todayRevenue_p), accent: true, green: false },
                  { icon: ReceiptText, label: "Orders today", value: String(summary.todayOrders), accent: false, green: false },
                  { icon: TrendingUp, label: "Average order", value: gbp(summary.aov_p), accent: false, green: false },
                  { icon: BadgePercent, label: "Saved vs 20% aggregator", value: gbp(summary.commissionSaved_p), accent: false, green: true },
                ].map((k) => (
                  <div key={k.label} className={`rounded-2xl border p-5 ${k.accent ? "border-transparent bg-ink text-white" : "border-line bg-white"}`}>
                    <k.icon className={`h-5 w-5 ${k.accent ? "text-silver" : k.green ? "text-basil" : "text-accent"}`} />
                    <p className={`mt-3 font-display text-3xl tabular-nums ${k.accent ? "text-metal" : k.green ? "text-basil" : "text-ink"}`}>{k.value}</p>
                    <p className={`mt-1 text-sm ${k.accent ? "text-silver/70" : "text-ink-soft"}`}>{k.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
                {/* Hourly revenue bars */}
                <div className="rounded-2xl border border-line bg-white p-6">
                  <h2 className="font-semibold text-ink">Revenue by hour</h2>
                  <div className="mt-6 flex h-40 items-end gap-2" role="img" aria-label="Bar chart of today's revenue by hour">
                    {summary.hourly.map((h, i) => (
                      <div key={h.h} className="group flex flex-1 flex-col items-center gap-2">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${Math.max(6, (h.rev / maxHourRev) * 100)}%` }}
                          transition={{ delay: i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          className="w-full rounded-t-md bg-accent/80 transition-colors group-hover:bg-accent"
                          title={`${h.h}:00 — ${gbp(h.rev)}`}
                        />
                        <span className="text-[0.65rem] tabular-nums text-ink/40">{h.h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Top dishes */}
                  <div className="rounded-2xl border border-line bg-white p-6">
                    <h2 className="font-semibold text-ink">Top dishes today</h2>
                    <ul className="mt-4 space-y-3">
                      {summary.top.map((t, i) => (
                        <li key={t.name} className="flex items-center gap-3 text-sm">
                          <span className="font-display text-lg tabular-nums text-ink/30">{i + 1}</span>
                          <span className="flex-1 text-ink">{t.name}</span>
                          <span className="font-semibold tabular-nums text-ink">{t.sold}×</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Low stock */}
                  <div className="rounded-2xl border border-line bg-white p-6">
                    <h2 className="flex items-center gap-2 font-semibold text-ink">
                      <AlertTriangle className="h-4 w-4 text-amber" /> Low stock
                    </h2>
                    {summary.lowStock.length === 0 ? (
                      <p className="mt-3 text-sm text-ink-soft">All items well stocked.</p>
                    ) : (
                      <ul className="mt-4 space-y-2.5">
                        {summary.lowStock.map((l) => (
                          <li key={l.id} className="flex items-center justify-between text-sm">
                            <span className="text-ink">{l.name}</span>
                            <button
                              type="button"
                              onClick={() => setTab("menu")}
                              className="rounded-full bg-amber/15 px-2.5 py-1 text-xs font-semibold text-amber cursor-pointer"
                            >
                              {l.stock} left — restock
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── LIVE ORDERS ── */}
          {tab === "orders" && (
            <motion.div key="ord" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              {activeOrders.length === 0 && (
                <p className="rounded-2xl border border-dashed border-ink/20 bg-white/60 px-6 py-12 text-center text-ink-soft">
                  No live orders right now — new orders appear here automatically.
                </p>
              )}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence>
                  {activeOrders.map((o) => {
                    const Icon = CHANNEL_ICON[o.channel as keyof typeof CHANNEL_ICON] ?? Globe;
                    return (
                      <motion.article
                        key={o.id}
                        layout
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="rounded-2xl border border-line bg-white p-5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                            <Icon className="h-4 w-4 text-accent" />
                            #{o.id} · {o.channel === "table" ? `Table ${o.table_no}` : o.channel}
                          </span>
                          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${STATUS_STYLE[o.status]}`}>{o.status}</span>
                        </div>
                        <p className="mt-3 min-h-10 text-sm leading-relaxed text-ink-soft">{o.items}</p>
                        <div className="mt-4 flex items-center justify-between">
                          <span className="font-display text-xl tabular-nums text-ink">{gbp(o.total_p)}</span>
                          {NEXT_STATUS[o.status] && (
                            <button
                              type="button"
                              onClick={() => advance(o)}
                              className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition-all hover:bg-graphite-soft active:scale-[0.97] cursor-pointer"
                            >
                              Mark {NEXT_STATUS[o.status]}
                            </button>
                          )}
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </div>

              <h2 className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-ink-soft">Completed today</h2>
              <div className="mt-3 overflow-hidden rounded-2xl border border-line bg-white">
                {orders.filter((o) => o.status === "served").slice(0, 8).map((o) => (
                  <div key={o.id} className="flex items-center justify-between border-b border-line px-5 py-3 text-sm last:border-0">
                    <span className="text-ink-soft">#{o.id} · {o.channel === "table" ? `Table ${o.table_no}` : o.channel}</span>
                    <span className="tabular-nums font-medium text-ink">{gbp(o.total_p)}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── MENU & INVENTORY ── */}
          {tab === "menu" && (
            <motion.div key="menu" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              {/* Add item */}
              <form onSubmit={addItem} className="mb-6 grid gap-3 rounded-2xl border border-line bg-white p-5 sm:grid-cols-[2fr_1fr_1fr_1fr_auto]">
                <input
                  required
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  placeholder="New dish name"
                  aria-label="New dish name"
                  className="rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-accent"
                />
                <input
                  required
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                  placeholder="Category"
                  aria-label="Category"
                  list="portal-cats"
                  className="rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-accent"
                />
                <datalist id="portal-cats">
                  {categories.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
                <input
                  required
                  value={draft.price}
                  onChange={(e) => setDraft({ ...draft, price: e.target.value })}
                  placeholder="Price £"
                  aria-label="Price in pounds"
                  inputMode="decimal"
                  className="rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-accent"
                />
                <input
                  value={draft.stock}
                  onChange={(e) => setDraft({ ...draft, stock: e.target.value })}
                  placeholder="Stock"
                  aria-label="Stock"
                  inputMode="numeric"
                  className="rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-accent"
                />
                <button
                  type="submit"
                  disabled={saving === "new"}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-graphite-soft disabled:opacity-50 cursor-pointer"
                >
                  {saving === "new" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                  Add
                </button>
              </form>

              {/* Inventory table */}
              <div className="overflow-x-auto rounded-2xl border border-line bg-white">
                <table className="w-full min-w-[640px] text-sm">
                  <thead>
                    <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-ink-soft">
                      <th className="px-5 py-3.5 font-semibold">Item</th>
                      <th className="px-4 py-3.5 font-semibold">Category</th>
                      <th className="px-4 py-3.5 font-semibold">Price (£)</th>
                      <th className="px-4 py-3.5 font-semibold">Stock</th>
                      <th className="px-4 py-3.5 font-semibold">On menu</th>
                    </tr>
                  </thead>
                  <tbody>
                    {menu.map((m) => (
                      <tr key={m.id} className={`border-b border-line last:border-0 ${m.active ? "" : "opacity-45"}`}>
                        <td className="px-5 py-3 font-medium text-ink">{m.name}</td>
                        <td className="px-4 py-3 text-ink-soft">{m.category}</td>
                        <td className="px-4 py-3">
                          <input
                            key={`p-${m.id}-${m.price_p}`}
                            defaultValue={(m.price_p / 100).toFixed(2)}
                            aria-label={`Price of ${m.name}`}
                            inputMode="decimal"
                            onBlur={(e) => {
                              const p = Math.round(parseFloat(e.target.value || "0") * 100);
                              if (Number.isFinite(p) && p !== m.price_p) saveItem(m.id, { price_p: p });
                            }}
                            className="w-20 rounded-lg border border-line px-2.5 py-1.5 tabular-nums text-ink outline-none focus:border-accent"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            key={`s-${m.id}-${m.stock}`}
                            defaultValue={m.stock}
                            aria-label={`Stock of ${m.name}`}
                            inputMode="numeric"
                            onBlur={(e) => {
                              const s = parseInt(e.target.value || "0", 10);
                              if (Number.isFinite(s) && s !== m.stock) saveItem(m.id, { stock: s });
                            }}
                            className={`w-16 rounded-lg border px-2.5 py-1.5 tabular-nums outline-none focus:border-accent ${
                              m.stock <= 5 ? "border-amber bg-amber/10 text-amber" : "border-line text-ink"
                            }`}
                          />
                        </td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            role="switch"
                            aria-checked={!!m.active}
                            aria-label={`${m.name} on menu`}
                            onClick={() => saveItem(m.id, { active: (m.active ? 0 : 1) as 0 | 1 })}
                            className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer ${m.active ? "bg-basil" : "bg-ink/15"}`}
                          >
                            <span
                              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${m.active ? "left-[22px]" : "left-0.5"}`}
                            />
                          </button>
                          {saving === m.id && <Loader2 className="ml-2 inline h-3.5 w-3.5 animate-spin text-ink-soft" />}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
