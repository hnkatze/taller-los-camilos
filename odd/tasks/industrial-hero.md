# industrial-hero

Branch: `feat/hero-redesign` (off `main@aaeab93`). Delivery: `ask-on-risk`.

## Objective

Make the landing read as a welding workshop within 3 seconds: compact header,
full-viewport typographic hero with an industrial voice, and an entrance
choreography that leads the visitor down the page. Header and hero first; the
rest of the sections follow in later features.

## Problem

The current hero (b45d4df) names the trade but still feels like an agency
landing: neutral condensed font (Oswald), generous header, restrained type
scale. The owner wants "aspecto industrial", "letras gigantes", and motion that
captures and guides.

## Scope

- Fonts: Big Shoulders Display (variable, display) + Barlow (400/500/600, body)
  via Fontsource, replacing the self-hosted Oswald/Inter TTFs.
- Header: compact bar (~56px), logo + 3 links + WhatsApp action.
- Hero: full-viewport, giant type as the graphic, photo as a material block,
  GSAP entrance choreography, reduced-motion fallback.

Out of scope: Stats, Services, Gallery, WhyChooseUs, Contact, Footer (later
features). CDN photo swap (waits for the owner's S3 folder).

## Constraints

- Mobile-first, slow rural connections: keep first load small; fonts are
  woff2 subsets, no font preloads of hashed files.
- WCAG 2.1 AA: text ≥4.5:1, focus visible, `prefers-reduced-motion` honored.
- Copy in plain Honduran Spanish; no invented claims (no founded year, no
  captions that describe things not in the photo).
- TDD: off (no test runner in the project). Checks: `npm run build`,
  browser screenshots at 390px and 1440px.

## Tasks

- [x] T1 Fonts: import Fontsource CSS in `src/styles/global.css`, update
      `@theme` font tokens, drop the `@font-face` blocks, remove the TTF
      preloads from `Layout.astro`, delete `public/fonts` and
      `src/assets/fonts`. Route: inline (mechanical). Check: build + screenshot.
- [x] T2 Header compact: ~56px bar, tighter logo, links, WhatsApp action,
      mobile menu still works. Route: delegated writer together with T3.
- [x] T3 Hero industrial: full-viewport typographic hero, photo block,
      services list, WhatsApp CTA, GSAP choreography with reduced-motion
      fallback. Route: delegated writer. Check: build + screenshots + a11y
      snapshot.
- [x] T4 Owner review in browser; iterate inline on small fixes; commit.

## Acceptance

- First screen at 390px and 1440px: trade + location readable, one WhatsApp
  CTA visible, photo visible without a dark veil.
- `npm run build` passes; no console errors on load.
- Reduced motion: content fully visible with no entrance animation.

## Progress

- T1: done, `npm run build` OK, 12 woff2 subsets emitted, h1/body computed families verified in browser
- T2: done. Header 56px measured in browser; mobile menu opens full height (844px), Escape closes, body scroll locked.
- T3: done. h1 240px at 1440, 68px at 390, no horizontal overflow; reduced-motion: 17/17 hero targets visible at 150ms with no animation; `npm run build` OK.
- T4: done. Owner reviewed each iteration; follow-ups landed as ba62716, 6855f49, 23997ee, c7cb307, 217049b, adb0089. Merged to main and pushed 2026-09-20 (origin/main 15e834f).

## Evidence

- T1: `701b9aa` feat(design): switch to Big Shoulders Display and Barlow via Fontsource
- Pre-feature hero split (b45d4df) kept as the base for T3.
- T2+T3: `c74b300` feat(landing): industrial header and typographic hero (delegated writer `hero-writer`, sonnet; parent verified in browser)
