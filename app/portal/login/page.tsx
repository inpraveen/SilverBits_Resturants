"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2, Lock, UtensilsCrossed } from "lucide-react";
import Logo from "@/components/Logo";

export default function PortalLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("owner@osterialumina.co.uk");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/portal/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }).catch(() => null);
    if (res?.ok) {
      router.replace("/portal");
    } else {
      setError("Invalid email or password.");
      setBusy(false);
    }
  }

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center bg-graphite px-5 py-12">
      <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo dark />
          <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-line-dark px-4 py-1.5 text-[0.8rem] font-medium tracking-wide text-silver/80">
            <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
            Restaurant Direct — Owner Portal
          </p>
        </div>

        <form
          onSubmit={submit}
          className="rounded-3xl border border-line bg-white p-8 shadow-[0_40px_80px_-32px_rgba(0,0,0,0.6)]"
        >
          <h1 className="font-display text-3xl text-ink">Sign in</h1>
          <p className="mt-1.5 text-sm text-ink-soft">
            Manage your restaurant — orders, menu and inventory.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="p-email" className="mb-1.5 block text-sm font-medium text-ink">
                Email
              </label>
              <input
                id="p-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[0.95rem] text-ink outline-none transition-all focus:border-accent focus:ring-4 focus:ring-accent/10"
              />
            </div>
            <div>
              <label htmlFor="p-pass" className="mb-1.5 block text-sm font-medium text-ink">
                Password
              </label>
              <input
                id="p-pass"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[0.95rem] text-ink outline-none transition-all focus:border-accent focus:ring-4 focus:ring-accent/10"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-4 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy || !password}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 font-medium text-white transition-all hover:bg-graphite-soft active:scale-[0.98] disabled:opacity-50 cursor-pointer"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
            Sign in to your restaurant
          </button>

          <div className="mt-6 rounded-xl bg-accent/[0.06] px-4 py-3 text-xs leading-relaxed text-ink-soft">
            <span className="font-semibold text-accent">Demo access:</span>{" "}
            owner@osterialumina.co.uk · password{" "}
            <code className="font-semibold">demo2026</code>
          </div>
        </form>
        <p className="mt-6 text-center text-xs text-silver/50">
          Powered by Silver Bits — Restaurant Direct
        </p>
      </motion.div>
    </div>
  );
}
