# seo-geo

Branch: `feat/seo-geo`. Delivery: `ask-on-risk`. TDD: off (no runner); checks = `npm run build` + inspect `dist/` (head, JSON-LD, sitemap) + rich-results/schema validation.

## Specs
- S1 "seo y geo, a full con todos lo miquis" (L1). Scope: classic local SEO + GEO (AI answer engines and geographic/local signals).
- S2 Schema: stable `@id` graph (Organization/LocalBusiness, WebSite, Service per service, FAQPage, BreadcrumbList), `sameAs`, `priceRange`, `logo`, refined type. No invented facts: unknown data stays out until the owner provides it.
- S3 Crawl layer: `llms.txt`, explicit AI-crawler policy in robots.txt, 404 page, PNG favicons + apple-touch-icon + web manifest, remove dead `og-image.svg`.
- S4 Content depth: per-service pages `/servicios/<slug>`, visible FAQ block (source of FAQPage), area-served/local copy, descriptive non-templated image alts. Assumption: copy drafted from existing site text, owner reviews facts.
- S5 Geo signals: `geo.position`/`ICBM`, address data in schema as far as the owner provides it, crawlable internal links (not only hash anchors).
- S6 Performance guardrails: check CWV risks flagged (GSAP weight, mobile hero LCP).

## Tasks
- [x] T1 S2,S5 Schema graph refactor + geo meta (ea4d153, 34e2f81)
- [x] T2 S3 Crawl layer (34e2f81)
- [x] T3 S4 Service pages + footer links + breadcrumbs (34e2f81)
- [x] T4 S4,S2 FAQ block + FAQPage + alts with location (34e2f81)
- [x] T5 S6 CWV check done on production (2026-12-08): mobile 99 perf / 100 a11y / 100 bp / 100 seo, LCP 2.0s, CLS 0.008. GSAP removed in design-v3, hero image now AVIF, CSS inlined.
- [x] T6 Build OK, 7 pages, JSON-LD parses, 404 noindex, sitemap lists 6 URLs

## Log
- L1 (2026-12-08) user: "seo y geo, a full con todos lo miquis"
- Audit by explorer: single page only, no FAQ/llms.txt/404, schema has no @id/sameAs/priceRange, address locality-only, apple-touch-icon is SVG.
- Owner: no social networks exist (sameAs omitted on purpose). Real GBP coords/CID from owner embed; previous coords were ~450 m off.
- Slice boundary: ~570 lines over 2 commits; one PR slice. No streetAddress/postalCode/priceRange/aggregateRating: no data, not invented.
- Shipped: merged into `main` inside `89b77a8` (design v3 merge) and live on https://www.tallerloscamilos.com. Verified live: canonical, robots max-image-preview, geo.position, schema graph, llms.txt, /servicios/* 200, sitemap 200, apex 308 -> www.
- Still owner-side: submit sitemap-index.xml in Search Console, request indexing of home + 5 service pages, align Google Business Profile address/hours, collect real reviews (no reviews exist; none invented).
