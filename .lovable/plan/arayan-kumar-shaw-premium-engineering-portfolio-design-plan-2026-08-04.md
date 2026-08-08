# Arayan Kumar Shaw — Premium Engineering Portfolio (Design Plan)

Design-only phase. Everything below is grounded in your uploaded repo (`PORTFOLIO-main`) and your July 2026 resume — no placeholder people, projects, or metrics.

## What the uploads gave us

**From the resume (authoritative, newer than the repo):**
- Roles: Web Developer @ UC Brand Labs (06/2026–present, remote) · Web Developer @ Pure Cosmeceuticals (10/2025–05/2026, on-site) · Mobile App Developer Intern @ Celebal Technologies/CSI (05–07/2025) · Flutter Developer Intern @ Tamizhan Skills (06/2025)
- Education: B.Tech CSE, UEM Jaipur, 2022–2026, CGPA 7.5
- Certifications: Google AI Essentials, AI Fluency for Students, Intro to Agent Skills, AI Fluency: Framework & Foundations
- Leadership: Lead Choreographer, Atrang Cultural Club · Operations Coordinator, The Speech Society
- Client brands: Lab91, Truth & Beauty, Truth & Beauty US, Zyro Life, Nutriwish, HKP Writes, Aure Jewellery
- Project families: AI/Full-Stack (Syntrix AI, PromptLens, Discharge Summary Agent, AI Spend Audit, Chat Application) · Mobile/Software (CampusVoice, Flutter Projects, Album Manager, ProcurePilot, Full Stack Task Manager, Suryapura Gram Vikas Portal) · Shopify/WordPress portfolio
- Contact: arayan713321@gmail.com · +91 90645 08660 · GitHub `Arayan713321` · LinkedIn `arayan-kumar-shaw-4619551a0`

**From the repo:** existing `portfolioData.js` (4 detailed projects with stacks and the real live URL `us.trytruthandbeauty.com`), Lenis smooth scroll, custom cursor, MagicLine, MatrixText, splash loader, cyan-on-black token set, and real preview images (`syntrix-ai-preview`, `tars-chat-preview`, `truth-beauty-preview`, `flutter-suite-preview`, `arayan-photo.webp`, `profile-splash`, `code-bg`).

**From your latest brief — a Google Doc work log** (`docs.google.com/document/d/17g92ZF2vU4C3xRwl1hDkKXwVl_ivkCHWPmY-hIdLM9s`) that you keep updated. It becomes a live surface on the site (section 12 below).

**Positioning shift:** the current site reads dev-hobbyist (emoji skill cards, terminal GitHub widget, randomized fake contribution grid, cyan-on-black hacker palette). The new one reads **product studio founded by an engineer**: restrained monochrome, editorial typography, case studies with business outcomes, motion as choreography rather than effect.

**Explicitly out of bounds:** terminal windows and fake shell prompts, matrix/rain text, neon cyan-on-black, glitch effects, scanlines, gaming or cyberpunk framing, "hacker" copy. The existing `MatrixText`, terminal GitHub chrome, and cyan token set are retired rather than restyled. Wordmark language is first-person-studio ("I design and build…"), never gamified.

## The five questions

Every section exists to answer exactly one of these. If a section cannot name its question, it does not ship.

| Question | Answered by |
| --- | --- |
| Who am I? | Hero, About, brand proof strip |
| What have I built? | Selected work, /work, Shopify practice, GitHub activity |
| How do I think? | Case studies (problem → approach → tradeoffs), work log, capabilities |
| Why hire me? | Experience timeline with outcomes, client brands, recognition |
| How to reach me? | Contact section, /contact, footer, resume |

## 1. Sitemap

Hybrid: a cinematic single-scroll home that sells, plus real routes for depth so recruiters can deep-link and Google can index.

```text
/                       Landing (scroll narrative)
  01 Hero               name, rotating roles, 3 CTAs
  02 Proof strip        brands shipped: Lab91 · Truth & Beauty · Nutriwish · Zyro Life · Aure · HKP
  03 About              short manifesto + stats + portrait
  04 Selected work      4 featured cases -> /work/$slug
  05 Shopify practice   commerce lane teaser -> /shopify
  06 Experience         timeline
  07 Currently building live entries from your work doc -> /log
  08 Capabilities       skill constellation
  09 Build activity     GitHub dashboard
  10 Recognition        certifications, leadership, education
  11 Contact            form + direct channels

/work                   All projects, filterable (AI · Full-Stack · Mobile · Commerce)
/work/$slug             Case study: problem / approach / stack / outcome / gallery
/shopify                Commerce practice index (7 client brands)
/shopify/$slug          Brand case study: overview / challenge / solution / impact / stack
/log                    Work log, synced from your Google Doc
/about                  Long-form bio, timeline, certifications, leadership, resume download
/contact                Standalone contact page
/resume                 Redirect to PDF
/not-found              404
sitemap.xml, robots.txt
```

Testimonials: kept as a slot inside Recognition, shown only once you supply real quotes — no invented praise.

## 2. Information architecture

**User journey (recruiter, ~40s):** Hero establishes who + what → brand strip proves the clients are real → About gives one-line credibility → Selected work gives a scannable outcome per project → one case study read → resume download or contact. A client's journey diverges at Shopify practice.

**Navigation flow:** fixed slim top bar — logo-mark `AKS` left, links (Work · Shopify · About · Contact) center, "Resume" pill right. On the landing page links are scroll-spy anchors; on inner routes they become real route links. Progress hairline under the bar. Mobile: hamburger → full-screen sheet with oversized type and staggered entry. `Cmd/Ctrl+K` command palette to jump anywhere.

**Scroll behavior:** Lenis smooth scroll (already in your repo, keep it), no scroll-jacking, no forced snapping. Hero holds pinned for ~80vh while the headline scales down and the brand strip slides in. Each section enters at ~15% viewport threshold.

**Section transitions:** alternating surface tone (background → elevated surface → background) instead of dividers; a full-bleed hairline that draws left-to-right on entry (the MagicLine idea, refined); section numerals (01–10) as large low-contrast marginalia.

**Interaction points:** magnetic cursor over CTAs and cards, project card image parallax on hover with slug reveal, copy-to-clipboard email, filter chips on /work, hovering a skill node dims unrelated nodes and lights up connections, resume download with real states (idle → downloading → done).

## 3. Design system

**Color** — near-monochrome with one accent, dark-first, full light mode. Both as oklch tokens in `src/styles.css`.
- Dark: background `#08090A`, surface `#101214`, elevated `#16191C`, border `rgba(255,255,255,0.08)`, foreground `#F4F5F6`, muted `#8B9196`
- Light: background `#FBFBFA`, surface `#FFFFFF`, elevated `#F4F4F2`, foreground `#0D0F10`, muted `#65696D`
- Accent: electric violet `#6E56F8` (primary action, links, active nav) + signal lime `#C7F464` used sparingly for "live" badges and outcome numbers
- No multi-stop gradients. Allowed: one radial accent bloom at 6–10% opacity behind the hero, and a 3% grain overlay.

**Typography**
- Display: tight geometric sans (Space Grotesk) — hero and section titles, `-0.03em` tracking, weight 500–600
- Body: DM Sans, 16/1.65, muted color for secondary text
- Mono: JetBrains Mono, uppercase 11px with `0.18em` tracking for labels, numerals, stack chips
- Scale: 12 · 14 · 16 · 18 · 21 · 28 · 40 · 60 · 84 · 120 (hero clamps 44px→120px)

**Spacing** — 4px base; steps 4/8/12/16/24/32/48/64/96/128/192. Section rhythm 128px mobile / 192px desktop. 12-column grid, 1240px max, 24px gutter mobile / 40px desktop. Radii: 6 (chips) · 12 (buttons, inputs) · 18 (cards) · 28 (feature panels).

**Component library** — nav bar, mobile sheet, command palette, hero role rotator, brand marquee, stat block, work card (large + compact), case-study hero, sticky meta rail, metric callout, gallery lightbox, timeline row, skill node + constellation canvas, GitHub stat tile, contribution heatmap, filter chip, form field, toast, footer.

**Iconography** — Lucide, 1.5px stroke, 18/20px, always label-paired. Zero emoji (replaces the current 📱🤖🛒 skill cards). Tech logos as monochrome SVG marks that colorize on hover.

**Buttons** — Primary: accent fill, 44px, subtle lift and shadow on hover. Secondary: 1px border, transparent, border brightens to foreground. Ghost: text with animated underline. Icon-only: 40px square. All get a `:focus-visible` accent ring, 150ms ease-out.

**Cards** — flat surface, 1px border, no shadow at rest. Hover: border brightens, content lifts 4px, media scales 1.03 inside `overflow:hidden`, mono metadata fades in. Featured work cards are full-bleed media with text over a bottom scrim.

**Animation guidelines** — durations 150 (micro) / 300 (standard) / 600 (section) / 900 (hero); easing `cubic-bezier(0.22,1,0.36,1)`; stagger 60ms. Vocabulary: fade+8px rise, character stagger for headlines, clip-path wipe for media, hairline draw, counter roll-up for stats. Each animation runs once, respects `prefers-reduced-motion` (fades only), never blocks reading, and uses transform/opacity only.

**Every animation must earn its place.** Each motion is justified by one of four jobs, and anything that fits none is cut:
1. *Direct attention* — reveal order tells you what to read first (headline before supporting copy before CTA).
2. *Explain relationship* — the timeline line drawing downward shows chronology; constellation links show which technologies connect.
3. *Confirm action* — hover, press, copy, submit, and download all give physical feedback.
4. *Preserve continuity* — shared-element transition from a work card into its case study so you never lose your place.

Cut list: looping background particles, decorative counters on non-meaningful numbers, letter-by-letter typing on body copy, scroll-jacked horizontal takeovers, elements that animate every time they re-enter view.

## 4. Hero

Full-viewport, left-aligned editorial — not centered-and-generic.

```text
┌──────────────────────────────────────────────────────────┐
│ AKS      Work  Shopify  About  Contact        [ Resume ] │
├──────────────────────────────────────────────────────────┤
│ 01 / INTRODUCTION                                        │
│                                                          │
│ ARAYAN                                    ┌────────────┐ │
│ KUMAR SHAW                                │  portrait  │ │
│                                           │  duotone,  │ │
│ I build |Shopify storefronts              │  parallax  │ │
│                                           └────────────┘ │
│ Software engineer shipping commerce,                     │
│ mobile and AI products for real brands.                  │
│                                                          │
│ [ View projects ]  [ Download resume ]  [ Contact ]      │
│                                                          │
│ -- SHIPPED FOR ----------------------------------------- │
│ LAB91 · TRUTH & BEAUTY · NUTRIWISH · ZYRO LIFE · AURE    │
└──────────────────────────────────────────────────────────┘
```

- Name animates in with per-character mask reveal, 40ms stagger.
- Role rotator cycles **Software Engineer → Shopify Developer → Frontend Engineer → Mobile App Developer → AI Engineer** with a vertical mask slide every 2.4s, mono caret, `aria-live="polite"`; on reduced motion it shows "Software Engineer" statically.
- Mouse-follow: portrait tilts ±4° toward the cursor (your existing `useMouseTilt`), a soft accent light trails at 60% lag, and the custom cursor grows into a labelled disc over CTAs.
- Background: fine dot grid drifting over 12s, one radial accent bloom, 3% grain. No particles, no starfield.
- CTAs: View projects (primary, scrolls to section 04) · Download resume (secondary, real PDF) · Contact (ghost).
- Scroll cue: mono "SCROLL" with a 24px pulsing hairline.

## 5. Experience

Sticky-year timeline, four real entries newest-first.

```text
        |  UC BRAND LABS                       06/2026 — PRESENT
 2026   |  Web Developer · Remote
   o----|  Shopify + WordPress builds · technical SEO · Core Web Vitals
        |  Clients: Nutriwish, Zyro Life, Aure Jewellery, HKP Writes
        |  [Shopify Liquid] [WordPress] [SEO] [Core Web Vitals]
```

The left rail holds the year, pinned while its entry scrolls; the connecting line draws downward as you scroll and the active node fills accent. Each row: company (display), role + location (mono), 2–3 achievement lines from the resume, stack chips, and an outcome pill where one genuinely exists (e.g. "startup time −1.5s", "improved LCP"). Education and internships share the rail with a lighter node style.

## 6. Project showcase

`/work` is a filterable index (All · AI/Full-Stack · Mobile · Commerce · Open Source) with large cards alternating 7/5 and 5/7 column widths so the grid never feels like a template. Real screenshots from your repo where they exist; a typographic fallback tile (project name in display type on surface) where they don't — never stock imagery.

Featured four (repo-backed, images ready):
1. **Syntrix AI** — GenAI career copilot · Next.js, TypeScript, Node/Express, OpenAI, LangChain, ChromaDB, NextAuth
2. **TARS** — real-time chat · React, Socket.io, MongoDB, JWT/Clerk, Vercel
3. **Truth & Beauty US** — live Shopify store · Liquid, Eurus theme, Core Web Vitals (also anchors the Shopify lane)
4. **Flutter App Suite** — production mobile apps · Flutter, Dart, clean architecture, offline storage

Secondary grid (from the resume, compact cards, awaiting detail from you): PromptLens · Discharge Summary Agent · AI Spend Audit · CampusVoice · ProcurePilot · Album Manager · Full Stack Task Manager · Suryapura Gram Vikas Portal.

`/work/$slug` case-study template:

```text
[ 01 / CASE STUDY ]        SYNTRIX AI
Full-bleed hero image, clip-path wipe on load
--------------------------------------------------
sticky rail          |  THE PROBLEM
Role                 |  ...
Year                 |  THE APPROACH
Stack                |  ...  (annotated screenshots)
Links: GitHub / Live |  WHAT SHIPPED   (feature list)
                     |  OUTCOME        (3 metric callouts)
                     |  GALLERY        (2-col, lightbox)
                     |  NEXT CASE ->
```

Metrics appear only where you can stand behind them; otherwise the outcome block states qualitative results.

## 7. Shopify case studies

A separate lane at `/shopify`, framed as a commerce practice rather than a card grid. The index is an editorial list of the 7 client brands (Lab91, Truth & Beauty, Truth & Beauty US, Zyro Life, Nutriwish, HKP Writes, Aure Jewellery); each row expands on hover to reveal a storefront thumbnail and a one-line result, with "Live" badges linking to real URLs (Truth & Beauty US confirmed live).

`/shopify/$slug` sections: Brand overview (category, market, platform) → Screenshots (desktop + mobile device frames with scroll parallax) → The challenge → What I built (custom Liquid sections, metafield-driven PDPs, app integrations, clamp-based responsive typography) → Business impact (performance, SEO, conversion framing) → Tech stack → next brand. The visual tone here is warmer and more brand-forward than the AI cases, so the two lanes read as different disciplines.

## 8. Skills visualization

No bars, no percentages, no emoji. A **capability constellation**: category anchors with technology nodes orbiting slowly on a canvas layer.

Categories: Frontend · Mobile · Backend · Databases · Shopify & CMS · AI/GenAI · Tools (Shopify and AI each earn a cluster, given your resume).

- Idle: gentle drift, node size reflecting depth of use.
- Hover a node: it scales, shows years and context, and lines light up to related nodes (React → React Native → Next.js).
- Click a category chip: unrelated clusters dim to 15% and the chosen cluster pulls to center.
- Mobile: degrades to a staggered marquee of monochrome tech marks plus tappable category accordions — same content, no canvas cost.

## 9. GitHub analytics dashboard

Replaces the terminal widget, and replaces the current **randomly generated fake heatmap** with real data from the GitHub API for `Arayan713321`, cached server-side.

Layout: four stat tiles (public repos · commits this year · stars earned · languages used) → real contribution heatmap with an accent intensity ramp → language distribution as one stacked horizontal ratio bar (not a pie) → activity timeline of recent pushes and releases → top repositories with language dot, stars, and last-commit recency. Tiles count up on entry. A rate-limited state shows last cached numbers rather than zeros.

## 10. Contact experience

Split layout: left is an oversized invitation ("Have something worth building?") with availability status and a response-time note; right is the form (name, email, project type, message) with floating labels, inline validation, an accent submit that morphs into a checkmark, and a toast confirmation. Below, direct channels as large hover-reveal rows — email (click to copy), LinkedIn, GitHub, X, Instagram, phone. The footer closes with a giant `ARAYAN KUMAR SHAW` wordmark, local time in Jaipur, and a "Built with" line.

## 12. Work log (from your Google Doc)

Your live work doc becomes the "How do I think?" proof — the section that separates a studio site from a static portfolio.

- **On the landing page:** a compact "Currently building" block between Experience and Capabilities — a status line (what you're shipping this week), plus the three most recent log entries as date + title + one line, and a link to the full log.
- **At `/log`:** a reverse-chronological editorial feed rendered from the doc — date rail on the left, entry body on the right, headings and lists preserved, tech tags derived from the entry text, deep-linkable anchors per entry.
- **How it stays live:** the doc is fetched server-side through the Google Docs connector (needs a one-time connect during the build phase), converted from the doc's JSON structure into typed entries, and cached with periodic revalidation so edits in the doc appear on the site without a redeploy. If the doc is unreachable, the last cached snapshot renders instead of an error.
- **Convention I'll rely on:** each entry starts with a Heading 2 formatted as `YYYY-MM-DD — Title`, with body text and bullets beneath. Anything above the first heading is treated as the "currently building" status line. If your doc is structured differently I'll adapt the parser to its actual headings.
- **Why it earns a place:** recruiters see continuous shipping, and clients see how you reason through problems in your own words. It answers "How do I think?" without you writing a blog.

## 13. Technical notes

- TanStack Start routes as sitemapped above; component-per-folder architecture mirroring your existing structure; content in typed data modules (`personal`, `experience`, `projects`, `shopify`, `skills`) so it is editable in one place.
- Tokens in `src/styles.css` (oklch), dark/light via the `.dark` class with system default and a persisted nav toggle.
- Motion: Lenis for scroll plus Motion for React for reveals; the constellation canvas lazy-loads client-only.
- Mobile-first breakpoints 480/768/1024/1280/1536; every hover interaction has a touch equivalent.
- SEO: unique title/description/og per route, Person + WebSite JSON-LD sitewide, Article-style JSON-LD per case study, sitemap.xml, robots.txt.
- Accessibility: WCAG AA contrast in both themes, visible focus rings, keyboard-operable palette/filters/lightbox, `prefers-reduced-motion` honored, semantic headings, alt text on every screenshot.
- Performance: responsive `srcset` images with lazy loading, preloaded fonts with `display:swap`, route-level code splitting, target LCP under 2.0s.
- Assets: the real screenshots, portrait, and resume PDF from your ZIP get registered as project assets rather than committed binaries.
- Google Docs connector linked for the work log; doc content fetched and parsed server-side, never in the browser.

## What I still need from you

1. Details for the resume-only projects (PromptLens, Discharge Summary Agent, AI Spend Audit, CampusVoice, ProcurePilot, Album Manager, Task Manager, Suryapura portal) — one line each on problem and result, plus screenshots or repo links.
2. Live URLs and screenshots for Lab91, Zyro Life, Nutriwish, HKP Writes, Aure Jewellery.
3. Any real metrics you can stand behind (Lighthouse deltas, traffic, conversion) for the Shopify cases.
4. Real testimonial quotes if you have them — otherwise that block stays out.
5. Read access to the work doc via the Google Docs connector — I'll prompt for that connection at the start of the build phase (the doc currently isn't readable from here without it).