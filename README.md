# Arayan Kumar Shaw — Portfolio

Portfolio of **Arayan Kumar Shaw** (Web Developer · Software Developer · AI Application Developer), built with React 19, TypeScript, TanStack Start + Router, Tailwind CSS v4, Motion, Lenis, Nitro (Vercel preset), and Supabase.

## Stack

- **Framework:** React 19, TypeScript, Vite 8, TanStack Start & TanStack Router
- **Server Runtime:** Nitro (`preset: "vercel"`)
- **Styling & Motion:** Tailwind CSS v4, Motion, Lenis smooth scroll, `cmdk`
- **Backend / Database:** Supabase (`contact_submissions` table via [drizzle/migrations/0000_create_contact_submissions.sql](drizzle/migrations/0000_create_contact_submissions.sql))

## Routes

- `/` — Editorial hero, live client deck, experience scroll journey, project showcase, education, and skills
- `/work` — Combined client sites (Shopify, WordPress, custom web builds) + personal projects
- `/work/$slug` — Project detail pages (`syntrix-ai`, `tars-chat`, `promptlens`, `flutter-apps`, `harry-potter-app`)
- `/clients` — Redirects (`301`) to `/work`
- `/about` — Story, education, leadership, certifications, and virtual job simulations
- `/contact` — Contact form (validated with Zod + honeypot + rate limit) and direct links

## Local Development

```bash
npm install
cp .env.example .env
# Fill in SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY (or SUPABASE_SERVICE_ROLE_KEY)
npm run dev
```

## Verification & Build

```bash
npx tsc --noEmit
npm run lint
npm test
npm run build
```

## Environment Variables (Vercel)

Set these in **Vercel Project Settings -> Environment Variables** (see `.env.example`):

- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (optional if using RLS `INSERT` with publishable key)
- `SUPABASE_PROJECT_ID`
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_PROJECT_ID`

## Deploy to Vercel

```bash
npx vercel
# After verifying the preview deployment:
npx vercel --prod
```
