# MDP Solutions

Client-facing showcase website for **Mohammed Dilshad P** (**MDP Solutions**), a Flutter app and web developer from Kerala, India. Built with Next.js (App Router), TypeScript (strict), Tailwind CSS, Framer Motion (`motion`), and Zod.

## Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + CSS design tokens (`--mint: #EAF8EF`, `--ivory: #FBFCF8`, `--emerald: #159B55`, `--deep-green: #103B2B`, `--charcoal: #17231D`, `--soft-sage: #D8EBDD`)
- **Fonts:** `Space Grotesk`, `Inter`, and `Noto Sans Malayalam` via `next/font/google`
- **Motion & Lottie:** `motion` (`motion/react`) + lazy-loaded `lottie-web` SVG player (`public/animations/`) with full `prefers-reduced-motion` support
- **Assets:** Audited inventory in [`ASSET_INVENTORY.md`](./ASSET_INVENTORY.md); exported web-ready logos & masked screenshots live in `public/projects/` (raw `assets/` stays untracked locally)
- **Validation & Enquiry Delivery:** `zod` + `app/api/enquiry/route.ts` forwarding to Web3Forms

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Documented in [`.env.example`](./.env.example):

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL for metadata, sitemap, and JSON-LD | `https://mdpsolutions.in` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number (digits only with country code) | `919778353618` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Direct email displayed and linked in `mailto:` | `mohammeddilshadputhukkudi@gmail.com` |
| `WEB3FORMS_ACCESS_KEY` | Server-side Web3Forms key used by `POST /api/enquiry` | _(unset)_ |
| `NEXT_PUBLIC_ENABLE_ANALYTICS` | Optional flag for analytics | `false` |

## Adding or Updating Projects

1. Open `content/projects.ts` and add or update an entry in `projects`.
2. Drop screenshots inside `public/projects/<slug>/` using `.webp` or `.png` filenames matching `screenshots` / `features[].screenshot`.
3. `lib/project-media.ts` resolves files present on disk automatically and falls back to neutral device-frame placeholders when images are missing.
4. Set `masked: true` on any client project and **never** commit screenshots containing real client names, phone numbers, addresses, vehicle numbers, or financial figures.
5. Set `draft: false` once all copy and masked assets are ready.

## Verification Scripts

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add the environment variables from `.env.example` (especially `NEXT_PUBLIC_SITE_URL` and `WEB3FORMS_ACCESS_KEY`).
4. Deploy. Static pages (`/`, `/work`, `/work/[slug]`, `/services`, `/about`) are prerendered at build time, while `/contact` and `/api/enquiry` handle enquiries dynamically.
