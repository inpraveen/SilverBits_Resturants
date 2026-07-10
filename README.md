# Silver Bits — Company Website

Premium marketing site for **Silver Bits** (silverbits.co.uk), a UK digital
product studio in Norwich. Product-led SaaS site centred on the flagship
product **Restaurant Direct** (zero-commission restaurant ordering).

## Stack

- **Next.js 16** (App Router, all pages statically prerendered)
- **Tailwind CSS 4** — design tokens in `app/globals.css`
- **framer-motion** — entrance/scroll animations (respects `prefers-reduced-motion`)
- **lucide-react** — icons

## Pages

| Route | Purpose |
|---|---|
| `/` | Hero, Restaurant Direct overview, Why Silver Bits, 5-step process, final CTA |
| `/restaurant-direct` | Flagship product landing page (4 channels, pillars, early access CTA) |
| `/products` | Ecosystem: Restaurant Direct + CRM & E-commerce (coming soon) |
| `/about` | Company story, at-a-glance, core principles |
| `/enquiry` | Lead-capture form + early access pricing + direct contact |
| `/privacy`, `/terms` | Legal |

## Design system

Hybrid light/dark: warm paper (`#f7f7f5`) pages with graphite (`#0b0d12`)
showcase bands, silver metallic gradient headings (`.text-metal`), cobalt
accent (`#2f5bff`). Type: **Fraunces** (display) + **Inter** (body).
All tokens live in `app/globals.css` under `@theme`.

## Run

```bash
npm run dev    # http://localhost:3000
npm run build  # production build (static)
```

## Leads database & admin

Every CTA funnels into `/enquiry` (early-access and product CTAs carry an
`?interest=` parameter that preselects the dropdown). Submissions are:

1. **Stored in SQLite** at `data/enquiries.db` via `POST /api/enquiry`
2. **Emailed** (best-effort copy) via FormSubmit to info@silverbits.co.uk

Manage leads at **`/admin`** — enter the admin key, then view, filter by
recency, set status (new / contacted / closed), or delete. The key comes from
the `ADMIN_KEY` env var (defaults to `silverbits2026` — set your own in
`.env.local` before deploying).

> Note: SQLite means the site now needs a Node host (`next start`, VPS,
> Railway, Fly.io). On serverless hosts like Vercel the filesystem is
> ephemeral — swap `lib/db.ts` for Supabase/Postgres before deploying there.

## Demo film & Owner Portal (MVP)

- **"View Restaurant Direct Demo"** buttons now play a 4-scene animated
  product film in a modal (`components/DemoVideo.tsx`) — order → kitchen →
  owner dashboard → 0% commission end card.
- **Owner Portal** at `/portal` (opens from Restaurant Direct page & footer
  in a new tab, separate sign-in at `/portal/login`). Demo credentials:
  `owner@osterialumina.co.uk` / `demo2026` (override with
  `PORTAL_DEMO_PASSWORD`). Features: today's KPIs + commission-saved counter,
  hourly revenue chart, top dishes, low-stock alerts, live order queue with
  status advance, and menu/inventory management (inline price & stock edits,
  availability toggles, add dishes) — all backed by SQLite at
  `data/restaurant.db` (auto-seeded, gitignored).

## Investor MVP prompt

`INVESTOR-MVP-PROMPT.md` contains a self-contained one-shot prompt that
builds a full Restaurant Direct product demo (ordering site → kitchen display
→ owner dashboard, seeded SQLite) for investor meetings.

## TODO before go-live

1. **Demo URL** — `DEMO_URL` in `components/Buttons.tsx` is a placeholder
   (`#demo`). Point it at the Mumbai Restaurant demo site.
2. **Enquiry form activation** — the form posts to FormSubmit for
   `info@silverbits.co.uk` (`components/EnquiryForm.tsx`). The **first real
   submission** sends a one-time activation email to that inbox — click the
   link once and all future leads arrive by email. No account needed.
3. **Phone number** — footer omits phone until one is available.
4. **Logo** — `components/Logo.tsx` is a code-drawn SVG ingot + wordmark;
   replace with official brand asset if one is produced later.
5. **Domain metadata** — `metadataBase` in `app/layout.tsx` is set to
   `https://silverbits.co.uk`; update if deploying elsewhere.
