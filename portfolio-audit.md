# Portfolio Audit Report — Aryan Kumar Shaw

**Generated:** August 04, 2026
**Target Repository:** Digital Craft Portfolio (`https://github.com/Arayan713321/`)

---

## 1. Broken Links & Generic Placeholders

- **Name Spelling Inconsistency:** Standardized across all metadata, routes, schema, and UI from `Arayan` to **`Aryan Kumar Shaw`**.
- **Generic Project GitHub URLs:** 
  - `TARS Chat`, `PromptLens`, `Discharge Summary Agent`, `AI Spend Audit`, `CampusVoice`, `ProcurePilot`, `Full Stack Task Manager`, and `Suryapura Gram Vikas Portal` all currently fall back to the generic profile link `https://github.com/Arayan713321` instead of specific repository URLs or demo links.
- **External Contact Links:** 
  - Twitter/X (`https://x.com/ix_my_fumes`) and Instagram (`https://www.instagram.com/ix_my_fumes`) need verification or clean integration.
- **Live Site Links:**
  - `truth-and-beauty-us` links to `https://us.trytruthandbeauty.com/` (Valid).
  - Indian brand storefronts (Lab91, Truth & Beauty, Nutriwish, Zyro Life, Aure Jewellery, HKP Writes) lack live site destination URLs or specific case study routing.

---

## 2. Missing Assets

- **Project Mockups & Screenshots:**
  - Screenshots/previews missing for: Lab91, Truth & Beauty (India), Zyro Life, Nutriwish, Aure Jewellery, HKP Writes, PromptLens, AI Spend Audit, Discharge Summary Agent, CampusVoice, ProcurePilot, Album Manager, Task Manager, Suryapura Gram Vikas Portal.
- **Favicon & OG Image:**
  - Missing custom `og-image.png` (social share card).
  - Missing proper `sitemap.xml`.

---

## 3. Unused Components & Dead Files

- **Unused UI Components (Shadcn/Radix):**
  - `src/components/ui/accordion.tsx`
  - `src/components/ui/alert-dialog.tsx`
  - `src/components/ui/breadcrumb.tsx`
  - `src/components/ui/calendar.tsx`
  - `src/components/ui/chart.tsx`
  - `src/components/ui/context-menu.tsx`
  - `src/components/ui/drawer.tsx`
  - `src/components/ui/dropdown-menu.tsx`
  - `src/components/ui/hover-card.tsx`
  - `src/components/ui/input-otp.tsx`
  - `src/components/ui/menubar.tsx`
  - `src/components/ui/navigation-menu.tsx`
  - `src/components/ui/pagination.tsx`
  - `src/components/ui/popover.tsx`
  - `src/components/ui/radio-group.tsx`
  - `src/components/ui/resizable.tsx`
  - `src/components/ui/scroll-area.tsx`
  - `src/components/ui/select.tsx`
  - `src/components/ui/sidebar.tsx`
  - `src/components/ui/slider.tsx`
  - `src/components/ui/table.tsx`
  - `src/components/ui/tabs.tsx`
  - `src/components/ui/toggle-group.tsx`
  - `src/components/ui/toggle.tsx`
- **Dead/Redundant Error Capture Utilities:**
  - `src/lib/error-capture.ts`
  - `src/lib/error-page.ts`
  - `src/lib/lovable-error-reporting.ts`

---

## 4. Content & Categorization Alignment

- **Hero Copy Mismatch:**
  - *Current:* Generic name title + rotating sub-role text.
  - *Required:* 
    - Heading: `Building digital products and premium commerce experiences.`
    - Subheading: `Software Engineer · Shopify Engineer · Product Builder`
    - Action Buttons: `Explore Work`, `Download Resume`, `Contact Me`
- **Project Categories Re-alignment:**
  - *Current:* 3 broad categories ("AI & Full-Stack", "Mobile", "Commerce").
  - *Required Categories:*
    1. **Commerce & Shopify**: Lab91, Truth & Beauty, Truth & Beauty US, Zyro Life, Nutriwish, Aure Jewellery, HKP Writes
    2. **AI & Full Stack**: Syntrix AI, PromptLens, AI Spend Audit, Chat Application (TARS), Discharge Summary Agent
    3. **Mobile & Software**: CampusVoice, ProcurePilot, Flutter Projects (Album Manager, Task Manager), Suryapura Gram Vikas Portal
- **Skills Section:**
  - *Required Capabilities:* Shopify Development, AI Integrations, Full-Stack Systems, Mobile Development, UI Engineering, Performance Optimization, Automation.
  - *Removal:* Ensure no percentage bars, numeric proficiency indicators, or emoji skill cards remain.

---

## 5. SEO Issues

- Meta tags and document title mention `Arayan` instead of `Aryan`.
- Missing target SEO text: `"Aryan Kumar Shaw — Software Engineer, Shopify Developer, and Product Builder."`
- Missing canonical URL setup and Twitter card image previews.
- Missing `sitemap.xml` for search crawler indexation.

---

## 6. Performance & Optimization Issues

- Fonts loaded via standard Google Webfont link without `font-display: swap`.
- Dynamic image resolution rendering in Work Cards without explicit dimensions or high-performance WebP fallback.
- Lenis smooth-scroll requires precise anchor offsets to prevent header overlay issues when deep-linking.

---

## 7. Accessibility (a11y) Issues

- Form inputs in `ContactForm.tsx` missing copy email capability, error states, and clear success messaging.
- Contrast ratio verification on muted monospace text (`label-mono text-muted-foreground`) against dark background surfaces.
- Focus outlines on interactive filter buttons and deep links need explicit keyboard accessibility rings.

---

## Audit Summary & Action Plan

1. Create `portfolio-audit.md` (Completed).
2. Propose technical implementation plan for code refactoring and content updates.
3. Perform complete refactoring pass across data files, components, case study routes, contact form, SEO setup, and assets.
4. Run full TypeScript compilation and Vite build checks to verify zero production errors.
