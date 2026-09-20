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

## Type hierarchy

Named steps; use these, not ad hoc sizes. Display is Big Shoulders Display,
everything else Barlow.

| Step | Use | Size | Weight | Leading | Case |
|---|---|---|---|---|---|
| display-hero | hero word | `clamp(3rem, min(23.5cqi, 30svh), 26rem)` | 900 | 0.82 | upper |
| display-xl | section title | `clamp(3.5rem, 12vw, 8rem)` | 900 | 0.85 | upper |
| display-lg | closing statements | `clamp(2.25rem, 7vw, 6rem)` | 900 | 0.9 | upper |
| display-md | hero row 2 | `clamp(1.75rem, min(7.5vw, 9svh), 9rem)` | 800 | 0.9 | upper |
| title | list row title | `text-3xl lg:text-4xl` | 800 | 1.0 | upper |
| statement | section intro, hero subtitle | `text-2xl lg:text-3xl` | 600 | 1.2 | sentence |
| body-lg | descriptions | `text-lg` | 400 | 1.6 | sentence |
| body | default | `text-base` | 400 | 1.5 | sentence |
| label | nav, buttons | `text-sm`/`text-base` | 800 (heading) or 500 (body) | 1 | upper (buttons, nav) |
| caption | photo captions, meta | `text-xs`/`text-sm` | 500 | 1.4 | sentence |

## Shapes

- Radius scale: `rounded` (4px) for every button, pill, chip and caption.
  `rounded-full` only for the floating WhatsApp bubble and dot markers.
  Nothing else: no `rounded-lg`, `rounded-xl`, `rounded-2xl`. Squared edges
  are the machined look; soft corners read as consumer app.
- Photos are rectangles, no radius. Their only ornament is the hazard strip.
- Hairlines: `border-smoke/15` (list rows), `border-smoke/25` (ghost buttons),
  `border-smoke/10` (header edge). Never thicker than 1px except the orange
  rule (`h-0.5`).

## Components

- **top-nav**: fixed, `h-(--header-h)` (56px), `bg-charcoal/95 backdrop-blur-md`,
  `border-b border-smoke/10`; logo mark + wordmark (display, 800, `text-xl`);
  links `label` in `ash`, active/hover `smoke`; right action `button-whatsapp`
  at `h-9`. Phone: logo + 44px hamburger; menu is a sibling of `<header>`,
  never a child (backdrop-filter clips fixed children).
- **section-header**: 12-col grid, `display-xl` title `lg:col-span-6`,
  `statement` `lg:col-span-5 lg:col-start-8`, both `lg:self-end`.
- **service-row**: `border-t border-smoke/15 last:border-b`, `py-6 lg:py-7`,
  `title` + `body-lg` (`max-w-prose`) + `button-pill`. Active or hover turns
  the title `welding-orange` (200ms).
- **media-panel**: `lg:sticky lg:top-[calc(var(--header-h)+2rem)]`,
  `aspect-[4/3] lg:aspect-[4/5]`, `bg-steel`, stacked images crossfading
  300ms, `hazard-strip` on top, `caption` below naming the active item.
- **hazard-strip**: `h-2.5` top edge,
  `repeating-linear-gradient(135deg, welding-orange 0 14px, charcoal 14px 28px)`.
  The one signature ornament; use it only on photos.
- **rule**: `h-0.5 w-full bg-welding-orange`, drawn once under a display block.
- **button-whatsapp** (primary): `bg-[#25D366] text-charcoal`, hover `#1da851`,
  `label` 800 upper, `px-7 py-4` (hero) or `h-9 px-4` (nav), `rounded`,
  `lucide:message-circle` icon, prefilled `whatsappLink(message)`.
- **button-ghost** (secondary): `border border-smoke/25 text-smoke`, hover
  `border-welding-orange text-welding-orange`, same padding and `rounded`.
- **button-pill** (inline action): `h-11 px-4 rounded border border-smoke/25`,
  hover to WhatsApp green when it opens WhatsApp.
- **action-bar** (phone): fixed bottom, two equal halves (call / WhatsApp),
  `h-(--action-bar-h)` + `env(safe-area-inset-bottom)`, hidden from `md`.
- Focus for every control: `focus-visible:outline-2 focus-visible:outline-offset-2
  focus-visible:outline-forge-yellow`.

## Band rhythm

Read the page as a sequence of bands. Never two text-only bands in a row.
Target: hero (type + photo) → services (list + sticky photo) → trabajos (photo
grid) → promise/why (statement + photo) → location/contact (map + details)
→ footer. Every band changes the dominant material (type, photo, map) from
the one before it. Empty space stays plain charcoal: no atmosphere, no glow.

## Do and Don't

Do
- Let one photo per band do the work; copy sits beside or under it in
  tightly aligned columns.
- Uppercase display, 800–900. Sentence-case everything that is read as prose.
- Name the trade and the place in words the customer uses (paila, techado,
  romana, Bonito Oriental), never abstractions.
- Prefill every WhatsApp link with the specific job it comes from.
- Measure before reporting: heights, overflow, target sizes, reduced motion.

Don't
- Don't center a section title with a decorative bar under it.
- Don't render identical icon-heading-text cards, stat strips with big
  numbers, or numbered eyebrows.
- Don't add backgrounds: grids, textures, gradients, glass.
- Don't leave a column shorter than its sibling by more than a line; give it
  the media or merge the columns.
- Don't invent facts, captions or claims the owner has not confirmed.
- Don't use bounce, elastic or entrance animations gated on a class.

## Section grammar

Derived from the approved references (focused-template.webflow.io,
glideapps.com). Every section below the hero follows this, no exceptions.

1. **Header row, two columns.** 12-col grid: display title on the left
   (`lg:col-span-6`), statement or intro on the right (`lg:col-span-5
   lg:col-start-8`), both `lg:self-end`. A title never sits alone with empty
   space beside it; an intro never sits alone under a title.
2. **Body row fills the width.** Media, or list + media. No column ends more
   than one line before its sibling; when one side is short, it gets the media
   (or a sticky panel), never air.
3. **Lists pair with media.** List on one side, a sticky media panel on the
   other (`lg:sticky lg:top-[calc(var(--header-h)+2rem)]`) that reacts to the
   active item: hover on pointer devices, scroll position otherwise. On phones
   the panel becomes one static image above the list.
4. **Every section pays off with an image.** At least one half-width or
   full-width photo or visual per section. A text-only section is unfinished.
5. **Three scale levels, always the same.** Display `clamp(3.5rem, 12vw, 8rem)`,
   statement `text-2xl lg:text-3xl`, body `text-base lg:text-lg`. Row titles
   inside a list use `text-3xl lg:text-4xl`.
6. **System whitespace only.** Header row to body row `mt-12 lg:mt-16`;
   section padding `py-16 lg:py-28`; inside a group `gap-2`–`gap-4`. Any other
   gap is a bug.

## Motion grammar

- One entrance per section, scroll-triggered once: title reveal (clip or rise)
  then body stagger (`y: 24`, 0.6s, stagger 0.08).
- One interaction per section that answers the user: active list item swaps the
  media panel (crossfade 300ms), hover turns the title orange and nudges the
  arrow.
- At most one scroll-linked effect per screen (parallax, sticky panel, pinned
  title). Never stack them.
- Everything above respects `prefers-reduced-motion` and the GSAP backstop.

## Verification before "done"

1. `npm run build` passes.
2. Screenshots at the widths above; no horizontal scroll; hero equals one
   screen.
3. Reduced motion emulated: all content visible with no animation.
4. Console clean on load.
