"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";

/* Leads are stored in the Silver Bits database via /api/enquiry
   (view them at /admin). A copy is also emailed via FormSubmit to
   info@silverbits.co.uk — first real submission triggers a one-time
   activation email to that inbox. */
const EMAIL_ENDPOINT = "https://formsubmit.co/ajax/info@silverbits.co.uk";

export const INTERESTS = [
  "Restaurant Direct — Early Access Pricing",
  "Restaurant Direct — General enquiry",
  "Website package — Starter (£120)",
  "Website package — Ecommerce (£300)",
  "Website package — Professional (£500)",
  "Website package — Enterprise Pro (£1300)",
  "CRM System",
  "ERP Solutions",
  "HRM Software",
  "Project Management",
  "Mobile Apps (Android & iOS)",
  "Digital / Social Media Marketing",
  "AI-Analytics",
  "Something else",
];

type Status = "idle" | "sending" | "sent" | "error";

const inputCls =
  "w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[0.95rem] text-ink placeholder:text-ink/35 outline-none transition-all duration-200 focus:border-accent focus:ring-4 focus:ring-accent/10 aria-[invalid=true]:border-red-500";

export default function EnquiryForm({
  defaultInterest,
}: {
  defaultInterest?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const preselect =
    defaultInterest && INTERESTS.includes(defaultInterest)
      ? defaultInterest
      : INTERESTS[0];

  function validateField(name: string, value: string): string {
    if (name === "name" && value.trim().length < 2)
      return "Please enter your name.";
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      return "Please enter a valid email address.";
    if (name === "phone" && value && !/^[+\d\s()-]{7,}$/.test(value))
      return "Please enter a valid phone number.";
    return "";
  }

  function onBlur(e: React.FocusEvent<HTMLInputElement>) {
    const msg = validateField(e.target.name, e.target.value);
    setErrors((p) => ({ ...p, [e.target.name]: msg }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — bots fill this, humans never see it
    if (data.get("_gotcha")) return;

    const nextErrors: Record<string, string> = {};
    for (const field of ["name", "email", "phone"]) {
      const msg = validateField(field, String(data.get(field) ?? ""));
      if (msg) nextErrors[field] = msg;
    }
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      const first = form.querySelector<HTMLInputElement>(
        '[aria-invalid="true"], input[name="' +
          Object.keys(nextErrors)[0] +
          '"]'
      );
      first?.focus();
      return;
    }

    setStatus("sending");
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      business: String(data.get("business") ?? ""),
      interest: String(data.get("interest") ?? ""),
      message: String(data.get("message") ?? ""),
      source:
        typeof window !== "undefined"
          ? window.location.pathname + window.location.search
          : "",
    };
    try {
      // Primary: store the lead in the Silver Bits database
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));

      // Best-effort: email a copy — never blocks the success state
      fetch(EMAIL_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      }).catch(() => {});

      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-3xl border border-line bg-white p-10 text-center"
        role="status"
      >
        <CheckCircle2 className="h-14 w-14 text-[#16a34a]" aria-hidden="true" />
        <h3 className="mt-6 font-display text-3xl text-ink">
          Enquiry received
        </h3>
        <p className="mt-3 max-w-sm text-ink-soft">
          Thank you — we&apos;ll get back to you shortly at the email you
          provided. In the meantime, feel free to explore the Restaurant Direct
          demo.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl border border-line bg-white p-7 sm:p-10"
    >
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <input type="hidden" name="_subject" value="New enquiry — silverbits.co.uk" />
      <input type="hidden" name="_template" value="table" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
            Name <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            onBlur={onBlur}
            aria-invalid={!!errors.name || undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputCls}
          />
          {errors.name && (
            <p id="name-error" role="alert" className="mt-1.5 text-sm text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
            Email <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@business.co.uk"
            onBlur={onBlur}
            aria-invalid={!!errors.email || undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputCls}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1.5 text-sm text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-ink">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+44 7000 000000"
            onBlur={onBlur}
            aria-invalid={!!errors.phone || undefined}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputCls}
          />
          {errors.phone && (
            <p id="phone-error" role="alert" className="mt-1.5 text-sm text-red-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="business" className="mb-1.5 block text-sm font-medium text-ink">
            Business name
          </label>
          <input
            id="business"
            name="business"
            type="text"
            autoComplete="organization"
            placeholder="Optional"
            className={inputCls}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="interest" className="mb-1.5 block text-sm font-medium text-ink">
            I&apos;m interested in
          </label>
          <select
            id="interest"
            name="interest"
            key={preselect}
            defaultValue={preselect}
            className={`${inputCls} cursor-pointer`}
          >
            {INTERESTS.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
            Tell us what you need
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="A little about your business and what you're looking for…"
            className={`${inputCls} resize-y`}
          />
          <p className="mt-1.5 text-xs text-ink/45">
            The more detail you share, the faster we can help.
          </p>
        </div>
      </div>

      <AnimatePresence>
        {status === "error" && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Something went wrong sending your enquiry. Please try again — or
              email us directly at{" "}
              <a href="mailto:info@silverbits.co.uk" className="font-semibold underline">
                info@silverbits.co.uk
              </a>
              .
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 text-base font-medium text-white transition-all duration-200 hover:bg-graphite-soft active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto cursor-pointer"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            Submit Enquiry
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </>
        )}
      </button>
      <p className="mt-4 text-xs leading-relaxed text-ink/45">
        We only use your details to respond to your enquiry. No newsletters, no
        sharing with third parties.
      </p>
    </form>
  );
}
