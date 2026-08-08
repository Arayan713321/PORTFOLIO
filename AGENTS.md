# Aryan Kumar Shaw — Portfolio Architecture Guidelines

## Technology Stack
- **Framework**: React 19 + TypeScript
- **Routing & SSR**: TanStack Router + TanStack Start
- **Server Runtime**: Nitro (Vercel Preset)
- **Styling**: Tailwind CSS v4 + Vanilla CSS
- **Animations**: Motion (Framer Motion) + Lenis Smooth Scroll
- **Icons**: Lucide React
- **Deployment**: Vercel Serverless SSR

## Project Structure
- `src/components/`: Reusable primitives, layout components, and section modules.
- `src/routes/`: File-based TanStack Router pages and sub-routes (`/`, `/work`, `/shopify`, `/about`, `/contact`, `/log`).
- `src/data/`: Centralized site metadata, personal details, and project case studies (`site.ts`).
- `src/lib/`: Helper utilities and server function handlers.
- `src/styles.css`: CSS Design tokens and global utility styles.

## Development & Production Commands
- **Local Dev**: `npm run dev`
- **Standard Build**: `npm run build`
- **Vercel Production Build**: `$env:NITRO_PRESET="vercel"; npm run build`
