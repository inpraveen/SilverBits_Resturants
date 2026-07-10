# One-Shot Investor MVP Prompt

Paste the prompt below into Claude Code (or a similar coding agent) in an
empty folder. It contains the full business context, so it works in one shot.

---

Build a complete, investor-demo-ready MVP of **Restaurant Direct** — the flagship product of Silver Bits, a digital product studio in Norwich, UK (silverbits.co.uk). Positioning: zero-commission restaurant ordering; "Your customers. Your orders. Your revenue."; businesses fully own their digital systems — no aggregator, no platform lock-in, no per-transaction fees. Early-access offer: limited to the first 10 restaurants. Contact: info@silverbits.co.uk, 1B The Street, Trowse, Norwich NR14 8SX.

**Stack**: Next.js (App Router) + Tailwind CSS + framer-motion + SQLite (better-sqlite3) with a seed script. TypeScript throughout. Everything must run with `npm install && npm run dev` — no external accounts, keys, or services.

**Build these four connected apps in one project, with a landing page at `/` that lets an investor click into each:**

1. **Customer ordering site** (`/order`) — a beautiful branded demo restaurant ("Osteria Lumina, Norwich Lanes"): menu with categories and dish cards (CSS-drawn plates or gradient imagery, no stock photos needed), basket with running total showing "Platform fees: £0.00", table-number or collection choice, and a demo checkout that creates a real order in the database. Mobile-first, elegant serif + sans typography, warm cream/amber restaurant palette.

2. **Kitchen display** (`/kitchen`) — live order queue that auto-refreshes (polling is fine): new orders appear with a subtle animation and sound-free pulse, each card shows items, table/collection, elapsed time, and one-tap status advance (new → preparing → ready → served). Dark theme, big touch targets, readable from two metres.

3. **Owner dashboard** (`/dashboard`) — today's revenue, order count, average order value, orders-per-hour chart, top dishes, and a "commission saved vs 20% aggregator" counter that makes the zero-commission story visceral. Include menu management (add/edit/disable dishes, change prices — writes to the DB and appears on `/order` immediately) and the live order list.

4. **Investor overview** (`/`) — one screen that frames the demo: Silver Bits brand, the problem (aggregators take 20-35%), the product, three buttons into the demos above, and headline metrics pulled live from the seeded database.

**Data**: SQLite schema for restaurants, menu_items, orders, order_items with a seed script (`npm run seed`) creating Osteria Lumina, ~15 dishes across 4 categories with realistic UK prices, and ~40 orders spread over "today" so charts and the kitchen queue look alive the moment the demo opens.

**Quality bar** (this is shown to investors): distinctive typography (e.g. Fraunces + Inter), consistent design tokens, smooth 150-400ms animations that respect `prefers-reduced-motion`, staggered list entrances, live-updating numbers that count up, loading and empty states everywhere, fully responsive 375px→1440px, no emoji icons (use lucide-react), no horizontal scroll, keyboard-accessible forms with visible focus states. Zero build errors; `npm run build` must pass. Finish with a README explaining the 3-minute investor walkthrough: place an order on `/order` → watch it appear on `/kitchen` → advance it → see revenue tick up on `/dashboard`.

---

## Why this prompt works in one shot

- **All context inline** — brand, positioning, address, pricing story; the agent never needs to ask.
- **Four apps, one DB** — the "order → kitchen → dashboard" loop is the demo; it shows a working product, not slides.
- **Seeded data** — charts and queues look alive instantly, no manual setup during the pitch.
- **Explicit quality bar** — names the fonts, motion rules, and accessibility so the output looks $10K, not scaffold.
- **Verifiable finish line** — `npm run build` passing + a scripted 3-minute walkthrough.
