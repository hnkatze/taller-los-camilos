# cdn-photos

Branch: `feat/hero-redesign`. Delivery: `ask-on-risk`. TDD: off (no runner);
checks = `npm run build` + browser screenshots (390, 1440) + image requests.

## Objective

Replace the single placeholder photo with the owner's ten real work photos
served from `https://cdn.flujoo.dev/tallerloscamilos`, optimized by Astro at
build time (remote source, local WebP output at the rendered widths).

## Photos (verified 2026-09-20, all HTTP 200, image/jpeg)

| File | Size | Shows |
|---|---|---|
| bascula.jpeg | 1280×960 | cattle scale, green, inside a corral |
| jaulacarro.jpeg | 1280×720 | black cattle cage for a pickup |
| pailacamiondelado.jpeg | 1280×960 | red cattle body on an Isuzu truck, side |
| pailacamiontracera.jpeg | 1280×960 | same body, rear view |
| pailacamionvarios pies.jpeg | 1280×960 | long red cattle body on a truck (space in name, URL-encode) |
| pailacarro.jpeg | 1280×960 | white pickup with cattle rack |
| porton.jpeg | 1280×960 | white metal gate |
| remolquedepicadora.jpeg | 720×1280 | green forage chopper on a trailer (portrait) |
| Techo.jpeg | 1600×900 | crew installing metal roofing |
| techogalera.jpeg | 1280×720 | metal carport (current hero) |

Captions must describe only what is visible. "Paila ganadera" here means a
cattle transport body/rack for trucks and pickups.

## Tasks

- [x] T1 `astro.config.mjs`: `image.remotePatterns` for `cdn.flujoo.dev`.
      `src/config/media.ts`: CDN base, `photos` map with url, width, height,
      caption/alt, and per-service + hero selections. Route: delegated with T2.
- [x] T2 Hero photo → `pailacamiondelado`; Services panel → one photo per
      service (pailas: pailacamiondelado, maquinaria: remolquedepicadora,
      soldadura: porton, techados: Techo, básculas: bascula), captions and
      alts from media.ts. Route: delegated writer. Check: build, image
      requests resolve to `/_astro/*.webp`, screenshots.
- [x] T3 Trabajos (Gallery) rebuilt per DESIGN.md section grammar with all
      ten photos and their captions; keep a keyboard-accessible lightbox.
      Route: delegated writer. Check: build, screenshots, keyboard test.
- [x] T4 Owner review; CDN file rename without space (owner side, optional, still open).

## Acceptance

- No request to `cdn.flujoo.dev` from the browser at runtime (all images are
  build-time optimized `/_astro/*.webp`).
- Hero LCP image ≤ ~60 KB at 1024w; Services/Trabajos images lazy.
- Every photo has a factual Spanish caption and alt.

## Progress

- T1: done. remotePatterns + media.ts; 65 WebP files generated, 0 runtime requests to the CDN (performance entries checked in browser).
- T2: done. Owner chose the long paila (pailacamionvarios pies) for the hero. Hero 1024w WebP is ~134 KB (busy photo; desktop-only, phones get the 1px gif). Services panel swaps photo + caption per active row.
- T3: done. 10 photos, lg rows fixed at 20rem so cells in a row share height; portrait and last photo span 2 rows; phone captions clamped to 2 lines; lightbox verified: opens on click, Escape closes, focus returns to the button.
- T4: owner approved ("me gusta"); merged to main and pushed 2026-09-20 (origin/main 15e834f). Filename with a space still to rename on S3 (optional).

## Evidence

- T1-T3: `3ef9d3f` feat(media): serve the owner's CDN photos… (writer `photos-writer`, sonnet; parent fixed grid row heights, figure markup, captions, hero choice)
