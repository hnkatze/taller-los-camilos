# Design

Layout and interaction standards for this landing page. These are defaults:
apply them without asking. Deviate only with a stated reason. Values marked
**(practice)** are common industry practice, not a cited standard.

Stack: Astro 7, Tailwind CSS v4, GSAP. Mobile-first. Audience on phones over
slow rural connections. Primary action: WhatsApp.

## Tokens

- Colors (`@theme` in `src/styles/global.css`): `charcoal` #1C1C1C (page),
  `steel` #2D2D2D, `iron` #232120 (alternate surfaces), `smoke` #F5F5F4 (text),
  `ash` #A3A3A3 (secondary text), `welding-orange` #F97316 (accent),
  `forge-yellow` #FBBF24 (focus ring, hover), `rust` #78350F. WhatsApp green
  `#25D366`, hover `#1da851`.
- Fonts: `font-heading` = Big Shoulders Display Variable (800–900 for display,
  uppercase), `font-body` = Barlow 400/500/600. Both via Fontsource.
- Layout vars (`:root`): `--header-h: 3.5rem` (fixed header),
  `--action-bar-h: 3.25rem` (fixed phone action bar).
- No decorative backgrounds: no grids, dot patterns, hairline textures, glass,
  gradient text. Solid surfaces, type and real photos carry the design.

## Viewport and section heights

- "One screen" means `100svh`, never `100vh` (mobile browser chrome makes
  `vh` unreliable). Use `dvh` only when the section must resize with the
  toolbar. Source: https://web.dev/blog/viewport-units
- Fixed header and phone action bar are part of that screen: pad with
  `pt-(--header-h)` and `pb-[calc(var(--action-bar-h)+1.5rem)]` on phones;
  honor `env(safe-area-inset-bottom)` on the bar itself.
  Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Environment_variables
- Hero: exactly one screen on every breakpoint. On desktop add a floor
  (`lg:min-h-[40rem]`) so very short viewports scroll instead of clipping.
- Other sections: `py-12`–`py-16` on phones, `py-20`–`py-28` on desktop
  **(practice)**.

## Width

- Content runs edge to edge with page gutters `px-5` (phone), `px-8` (sm),
  `px-10` (lg). No centered `max-w-*` wrapper on hero or header.
- Body copy is the exception: cap paragraphs at `max-w-prose`/`max-w-2xl`
  (about 65ch). Readable line length 50–75 characters; WCAG 1.4.8 ceiling 80.
  Source: https://baymard.com/blog/line-length-readability
- Display type scales from the container, not the viewport: wrapper
  `@container`, size in `cqi` units with an `svh` cap, e.g.
  `text-[clamp(3rem,min(23.5cqi,30svh),26rem)]`. Never let a display word wrap:
  `whitespace-nowrap`.

## Spacing

- 4px base grid (Tailwind `--spacing: 0.25rem`); layout rhythm in 8px steps.
  Source: https://m3.material.io/foundations/layout/understanding-layout/spacing
- Inside a group: 8–16px (`gap-2`–`gap-4`). Between groups: 32–40px
  (`mt-8`–`mt-10`). Between sections: see heights above.
- When a fixed-height section has slack, distribute it between groups
  (`justify-between`), never leave one hole.

## Breakpoints and test widths

- Tailwind v4 defaults, mobile-first: `sm` 640, `md` 768, `lg` 1024,
  `xl` 1280, `2xl` 1536. Source: https://tailwindcss.com/docs/responsive-design
- Verify every layout change at 360, 390, 768, 1024, 1366×768 and 1440×900
  before reporting it done.

## Touch and pointer targets

- Minimum 44×44 CSS px for every tappable control (Apple HIG 44pt, Material
  48dp); WCAG 2.2 SC 2.5.8's 24px is a legal floor, not a target. Keep at
  least 8px between adjacent targets.
  Source: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- Buttons: `py-4` (16px) plus 18px text clears 44px. Icon-only controls:
  explicit `h-11 w-11` and an `aria-label`.

## Typography

- Body 16px minimum on phones (`text-base`); form inputs never below 16px or
  iOS zooms on focus. Source: https://css-tricks.com/16px-or-larger-text-prevents-ios-form-zoom/
- Fluid sizes with `clamp()` and a relative unit in the preferred value.
  Source: https://web.dev/articles/baseline-in-action-fluid-type
- Scale steps at least 1.25× apart. Body line-height 1.5–1.6; display
  0.82–1.1 **(practice)**. Uppercase only for display and short labels.
- No em dashes in copy. Copy in plain Honduran Spanish; nothing invented
  (no founding year, awards or client names without the owner's confirmation).

## Fixed header and anchors

- Header 56px on all breakpoints (Material compact top app bar 56dp; iOS 44pt
  row). Source: https://m2.material.io/components/app-bars-top
- Every anchor target section gets `scroll-mt-(--header-h)` so jump links
  land below the header.
  Source: https://css-tricks.com/fixed-headers-and-jump-links-the-solution-is-scroll-margin-top/

## Phone action bar

- Fixed bottom bar 52–64px plus `env(safe-area-inset-bottom)`; hidden from
  `md` up. The page body reserves its height (`pb-20 md:pb-0` on `<main>`).
- One primary action visible at a time on phones: if the bar shows WhatsApp,
  the hero CTA is the same action, not a competing one.

## Images

- Every image declares intrinsic size or `aspect-ratio` to avoid layout shift
  (CLS ≤ 0.1). Source: https://web.dev/learn/design/responsive-images
- Hero/LCP image: `loading="eager"`, `fetchpriority="high"`, `srcset` +
  `sizes` matched to the rendered width; never lazy.
  Source: https://web.dev/articles/fetch-priority
- Images that exist only on desktop use `<picture>` with a 1px `data:` source
  under `lg` so phones download nothing (`display:none` still downloads).
- Targets: LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms on a mid-range phone over slow
  4G. Source: https://web.dev/articles/vitals
- Real work photos only; captions describe what is visible, nothing more.

## Motion

- Every animation has a `prefers-reduced-motion: reduce` path: early return,
  content fully visible in the static DOM. Never gate visibility on a class.
  Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion
- Durations: micro 100–150ms, components 200–300ms, section entrances
  300–500ms; nothing over 800ms except a deliberate hero choreography.
  Source: https://m3.material.io/styles/motion/easing-and-duration
- Ease out (`expo.out`, `power3.out`); no bounce or elastic. Animate only
  transform, opacity, clip-path.
- GSAP: `gsap.from()` on a visible DOM, `try/catch`, and a `forceVisible`
  backstop (timeline complete + timeout).

## Verification before "done"

1. `npm run build` passes.
2. Screenshots at the widths above; no horizontal scroll; hero equals one
   screen.
3. Reduced motion emulated: all content visible with no animation.
4. Console clean on load.
