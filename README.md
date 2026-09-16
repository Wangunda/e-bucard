# e-bucard

Free, open-source, QR-code-based virtual business cards — built first for
Kenyan and African users. Create a digital card, share it as a QR code, scan
someone else's card at an event to save it permanently, and revisit your
whole collected network anytime, on any device. See
[docs/e-bucard.pdf](docs/e-bucard.pdf) for the full product document.

## Stack

- **Frontend**: Next.js 16 (App Router, TypeScript, Tailwind CSS)
- **Backend**: Supabase (Postgres + Auth + auto-generated API, Row-Level Security)
- **Auth**: Passwordless email one-time code (6-digit)
- **QR generation**: [`qrcode`](https://www.npmjs.com/package/qrcode) (client-side)
- **QR scanning**: [`html5-qrcode`](https://www.npmjs.com/package/html5-qrcode) (browser camera)
- **PWA**: installable, caches already-visited cards/connections for offline viewing
- **License**: MIT

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project (the free tier is enough).
2. In the SQL Editor, run [`supabase/schema.sql`](supabase/schema.sql). This creates the `profiles` and `connections` tables, a trigger that creates an empty profile row on signup, and all Row-Level Security policies.
3. In **Authentication → Providers → Email**, OTP sign-in is on by default — no extra setup needed. (Optionally disable "Confirm email" if you want codes to work immediately in a dev project.)
4. For production, connect a custom SMTP provider under **Project Settings → Authentication → SMTP Settings** — Supabase's built-in mailer is rate-limited and meant for testing only. [Resend](https://resend.com) has a free tier that works well.
5. Grab your **Project URL** and **anon public key** from **Project Settings → API**.

No redirect URL configuration is needed — sign-in uses a 6-digit code typed into the app, not a clickable link, so there's nothing to allowlist.

## 2. Configure the app

```bash
cp .env.local.example .env.local
```

Fill in:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Until these are set, the app runs but shows a "Supabase isn't connected yet" banner and sign-in/cards are disabled.

## 3. Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How it works

- `profiles` — one row per user (`id` = auth user id): `full_name`, `title`, `company`, `phone`, `email`, `website`, `linkedin`, `twitter`, `qr_slug`. Any profile is publicly readable (a card is meant to be shown); only the owner can write to their own row.
- `connections` — one row per "card collected" event: `owner_id` (who scanned), `contact_id` (who was scanned), `met_at`, `note`. Only the owner can read or write their own connections.
- `/login` — email one-time code sign-in, no password ever.
- `/dashboard` — edit your card and see your personal QR code (generated client-side from `qr_slug`, points to `/c/[slug]`).
- `/c/[slug]` — public card view, works for anyone without an account.
- `/scan` — opens the camera, decodes a QR code, looks up the profile by slug, and saves it to your `connections` (with duplicate-scan and scan-your-own-code handling).
- `/connections` — your collected cards, searchable by name, company, or event.

## Deploying

Push to GitHub and import the repo into [Vercel](https://vercel.com/new) or [Netlify](https://app.netlify.com). Set the same two environment variables there. No redirect URL setup needed in Supabase.

## Roadmap (v2)

- Phone-number OTP login (once SMS cost is justified by usage)
- Team/organization cards
- Export connections to CSV / vCard
- View analytics for card owners
