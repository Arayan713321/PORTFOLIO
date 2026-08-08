# Aryan Kumar Shaw — Portfolio

Software Engineer & E-Commerce Specialist building high-performance Shopify storefronts, mobile applications, applied AI systems, and modern web applications across 12+ live deployments.

## Tech Stack
- **UI Framework**: React 19, TypeScript
- **Build Tool**: Vite 8
- **Routing & SSR**: TanStack Router & TanStack Start
- **Server Engine**: Nitro Engine
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion / Motion, Lenis Smooth Scroll
- **Deployment**: Vercel Serverless SSR

## Project Structure
```
src/
├── components/     # UI primitives, cards, navigation, and section layouts
├── routes/         # File-based TanStack Router pages (/work, /shopify, /about, /contact, /log)
├── data/           # Central site data, personal info, and project case studies
├── lib/            # Utilities & server functions
├── hooks/          # Custom React hooks
└── styles.css      # Global CSS design tokens
```

## Development
Install dependencies and run the local development server:
```bash
npm install
npm run dev
```

## Production Build
To create a production build locally:
```bash
npm run build
```

To run a production build configured specifically for Vercel deployment:
```powershell
$env:NITRO_PRESET="vercel"; npm run build
```

To preview the production build locally:
```bash
npm run preview
```

## Deployment
This project is connected directly via GitHub to **Vercel** (`portfolio-two-eosin-49.vercel.app`) using automatic SSR deployment.
