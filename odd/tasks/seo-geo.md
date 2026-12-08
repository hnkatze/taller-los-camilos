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
- T1 S2,S5 Schema graph refactor + geo meta (inline)
- T2 S3 Crawl layer (llms.txt, robots, 404, icons, manifest) (inline)
- T3 S4 Service pages + internal linking + breadcrumbs (inline)
- T4 S4,S2 FAQ block + FAQPage + alt rewrite (inline)
- T5 S6 CWV check and fixes (inline)
- T6 Build + dist validation

## Log
- L1 (2026-12-08) user: "seo y geo, a full con todos lo miquis"
- Audit by explorer: single page only, no FAQ/llms.txt/404, schema has no @id/sameAs/priceRange, address locality-only, apple-touch-icon is SVG.
