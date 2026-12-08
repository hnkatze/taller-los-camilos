# design-v3

Branch: `feat/design-v3` (off `feat/seo-geo`). Delivery: `ask-on-risk`. TDD: off (no runner); checks = `npm run build`, Lighthouse mobile, screenshots 390 and 1440.

## Specs
- S1 "este desing vamos a usar mira" (L1): implement `docs/design/taller-los-camilos-v3.html` (owner's chosen design) as the site: cream surface, rounded tiles and pills, yellow ticker, hero photo with overlapping panel, bento services, team photo + 4 stat cards, masonry gallery with filters, FAQ, slate contact + footer with giant wordmark.
- S2 The v3 file is desktop-only (fixed px, 1320px wrap). Mobile is designed here following the same language: stacked, 44px+ targets, fixed bottom action bar (Llamar / WhatsApp), no horizontal scroll at 390px.
- S3 Copy, WhatsApp messages, phone, hours, address stay exactly as in v3 / `src/config/*`. No invented facts.
- S4 GSAP removed. The only continuous motion is the CSS ticker (paused for reduced motion). Hover/focus transitions only, <= 200ms, transform/opacity/colors.
- S5 Gallery filter buttons (Todos, Pailas, Techos, Estructuras, Maquinaria, Básculas) must work (accessible toggle buttons, no layout jump), lightbox via native `<dialog>` kept.
- S6 Keep SEO/GEO intact: one h1, ids `#hero #servicios #por-que-elegirnos #galeria #preguntas #contacto`, FAQ from `faqs` in `src/config/seo.ts`, JSON-LD untouched, internal links to `/servicios/<slug>/`.
- S7 Performance: Lighthouse mobile >= 95, LCP photo preloaded via `<Image loading="eager" fetchpriority="high">`, no GSAP, fonts self-hosted.
- S8 Sub-pages (`/servicios/*`, `/404`) restyled to the same language.

## Tasks
- [x] T1 tokens + global.css + Layout cleanup (parent)
- [x] T2 Header (floating pills, static variant) + Hero + Ticker (writer 1)
- [x] T3 Services bento + Why/team (writer 2)
- [x] T4 Gallery (filters+lightbox) + FAQ (writer 3)
- [x] T5 Contact + Footer + MobileActionBar (writer 4)
- [x] T6 index.astro wiring, service pages, 404, DESIGN.md update, remove gsap (parent)
- [x] T7 Build, Lighthouse, screenshots 390/1440

## Log
- L1 (2026-12-08) user: "este desing vamos a usar mira" + file taller-los-camilos-v3.html (copied to docs/design/).
- Route: T2-T5 delegated, 4 parallel writers with disjoint surfaces (context backstop + parallel units). Writers do not build (other units mid-edit would break it); parent integrates.
- Evidence: build 7 pages; Lighthouse mobile 96-98 perf / 100 a11y / 100 bp / 100 seo, desktop 100; observed LCP 146ms (simulated 2.5s at 4G lantern); total 838 KiB. Fixed along the way: rust-on-sand contrast (3.86 -> use rust-deep 5.77), forge link on slate (-> forge-light 5.5), footer wordmark contrast, map button aria-label/content mismatch, hero AVIF (247KB -> 33/76/120KB), section photo quality 58, CSS inlined.
- Delivered (2026-12-08): branch `feat/design-v3` pushed, merged into `main` with `89b77a8` (no-ff) and pushed to origin/main. Slice: one PR-sized merge, 35 files, ~1900 insertions; review boundary is the merge commit (parent `e46bb52`).
