"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  RefreshCw,
  Trash2,
  Mail,
  Phone,
  Inbox,
  Loader2,
} from "lucide-react";

type Enquiry = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  business: string | null;
  interest: string | null;
  message: string | null;
  source: string | null;
  status: "new" | "contacted" | "closed";
  created_at: string;
};

const STATUS_STYLES: Record<string, string> = {
  new: "bg-accent/10 text-accent",
  contacted: "bg-amber/15 text-amber",
  closed: "bg-basil/10 text-basil",
};

export default function Admin() {
  const [key, setKey] = useState("");
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [rows, setRows] = useState<Enquiry[]>([]);

  async function load(k = key) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/enquiry?key=${encodeURIComponent(k)}`);
      if (res.status === 401) {
        setError("Wrong admin key.");
        setAuthed(false);
        return;
      }
      const data = await res.json();
      setRows(data.enquiries);
      setAuthed(true);
    } catch {
      setError("Could not load enquiries.");
    } finally {
      setLoading(false);
    }
  }

  async function setStatus(id: number, status: string) {
    setRows((r) =>
      r.map((e) => (e.id === id ? { ...e, status: status as Enquiry["status"] } : e))
    );
    await fetch(`/api/enquiry?key=${encodeURIComponent(key)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
  }

  async function remove(id: number) {
    if (!confirm("Delete this enquiry permanently?")) return;
    setRows((r) => r.filter((e) => e.id !== id));
    await fetch(`/api/enquiry?key=${encodeURIComponent(key)}&id=${id}`, {
      method: "DELETE",
    });
  }

  if (!authed) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-5 pt-16">
        <div className="rounded-3xl border border-line bg-white p-8">
          <Lock className="h-6 w-6 text-accent" aria-hidden="true" />
          <h1 className="mt-4 font-display text-3xl text-ink">Leads admin</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Enter the admin key to view and manage enquiries.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              load();
            }}
            className="mt-6 space-y-3"
          >
            <label htmlFor="admin-key" className="sr-only">
              Admin key
            </label>
            <input
              id="admin-key"
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Admin key"
              className="w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[0.95rem] text-ink outline-none transition-all focus:border-accent focus:ring-4 focus:ring-accent/10"
            />
            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading || !key}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 font-medium text-white transition-all hover:bg-graphite-soft active:scale-[0.98] disabled:opacity-50 cursor-pointer"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Unlock
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-ink">Leads</h1>
          <p className="mt-1 text-sm text-ink-soft">
            {rows.length} enquiries ·{" "}
            {rows.filter((r) => r.status === "new").length} new
          </p>
        </div>
        <button
          type="button"
          onClick={() => load()}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink/30 cursor-pointer"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {rows.length === 0 ? (
        <div className="mt-12 flex flex-col items-center rounded-3xl border border-dashed border-ink/20 bg-white/60 px-8 py-16 text-center">
          <Inbox className="h-8 w-8 text-ink/30" aria-hidden="true" />
          <p className="mt-4 font-medium text-ink">No enquiries yet</p>
          <p className="mt-1 text-sm text-ink-soft">
            Leads from every CTA on the site will appear here the moment they
            arrive.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          <AnimatePresence>
            {rows.map((e) => (
              <motion.article
                key={e.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-line bg-white p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-semibold text-ink">{e.name}</h2>
                      {e.business && (
                        <span className="text-sm text-ink-soft">
                          {e.business}
                        </span>
                      )}
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[e.status]}`}
                      >
                        {e.status}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-soft">
                      <a
                        href={`mailto:${e.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-accent cursor-pointer"
                      >
                        <Mail className="h-3.5 w-3.5" /> {e.email}
                      </a>
                      {e.phone && (
                        <a
                          href={`tel:${e.phone}`}
                          className="inline-flex items-center gap-1.5 hover:text-accent cursor-pointer"
                        >
                          <Phone className="h-3.5 w-3.5" /> {e.phone}
                        </a>
                      )}
                      <span className="text-ink/40">
                        {new Date(e.created_at + "Z").toLocaleString("en-GB")}
                      </span>
                    </div>
                    {e.interest && (
                      <p className="mt-2 text-sm font-medium text-accent">
                        {e.interest}
                      </p>
                    )}
                    {e.message && (
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
                        {e.message}
                      </p>
                    )}
                    {e.source && (
                      <p className="mt-2 text-xs text-ink/35">from {e.source}</p>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <label htmlFor={`status-${e.id}`} className="sr-only">
                      Status
                    </label>
                    <select
                      id={`status-${e.id}`}
                      value={e.status}
                      onChange={(ev) => setStatus(e.id, ev.target.value)}
                      className="rounded-full border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink outline-none transition-colors hover:border-ink/30 focus:border-accent cursor-pointer"
                    >
                      <option value="new">new</option>
                      <option value="contacted">contacted</option>
                      <option value="closed">closed</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => remove(e.id)}
                      aria-label={`Delete enquiry from ${e.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-ink/40 transition-colors hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
