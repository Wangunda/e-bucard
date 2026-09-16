# e-bucard

Free, open-source, QR-code-based virtual business cards — built first for
Kenyan and African users. Create a digital card, share it as a QR code, scan
someone else's card at an event to save it permanently, and revisit your
whole collected network anytime, on any device. See
[docs/e-bucard.pdf](docs/e-bucard.pdf) for the full product document.

## Stack

- **Frontend**: Next.js 16 (App Router, TypeScript, Tailwind CSS)
- **Backend**: Supabase (Postgres + Auth + auto-generated API, Row-Level Security)
- **Auth**: Passwordless email magic link
- **QR generation**: [`qrcode`](https://www.npmjs.com/package/qrcode) (client-side)
- **QR scanning**: [`html5-qrcode`](https://www.npmjs.com/package/html5-qrcode) (browser camera)
- **PWA**: installable, caches already-visited cards/connections for offline viewing
- **License**: MIT

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project (the free tier is enough).
2. In the SQL Editor, run [`supabase/schema.sql`](supabase/schema.sql). This creates the `profiles` and `connections` tables, a trigger that creates an empty profile row on signup, and all Row-Level Security policies.
3. In **Authentication → URL Configuration**, add your site URL (e.g. `http://localhost:3000` for local dev, plus your production URL later) to **Site URL** and **Redirect URLs** so magic links work: `http://localhost:3000/auth/callback`.
4. In **Authentication → Providers → Email**, magic link / OTP sign-in is on by default — no extra setup needed. (Optionally disable "Confirm email" if you want links to work immediately in a dev project.)
5. Grab your **Project URL** and **anon public key** from **Project Settings → API**.

## 2. Configure the app

```bash
cp .env.local.example .env.local
```

Fill in:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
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
- `/login` — email magic link sign-in, no password ever.
- `/dashboard` — edit your card and see your personal QR code (generated client-side from `qr_slug`, points to `/c/[slug]`).
- `/c/[slug]` — public card view, works for anyone without an account.
- `/scan` — opens the camera, decodes a QR code, looks up the profile by slug, and saves it to your `connections` (with duplicate-scan and scan-your-own-code handling).
- `/connections` — your collected cards, searchable by name, company, or event.

## Deploying

Push to GitHub and import the repo into [Vercel](https://vercel.com/new) or [Netlify](https://app.netlify.com). Set the same three environment variables there, and add the deployed URL to Supabase's **Redirect URLs** and to `NEXT_PUBLIC_SITE_URL`.

## Roadmap (v2)

- Phone-number OTP login (once SMS cost is justified by usage)
- Team/organization cards
- Export connections to CSV / vCard
- View analytics for card owners
