# Design system — Red, chrome, and neutral surfaces

The corrected December 2026 direction blends the existing U/N identity and main
red with the structure studied across www.thealchemists.co: an art-led opening,
large personal statement, compact project rows, split content bands, bordered
service grid, and strong contact close. The reference interrupts its quiet canvas
with substantial colored media, panels, and interactions. The first pass
understated that color weight and incorrectly kept key surfaces charcoal in
light mode. This implementation corrects both readings while preserving approved
content, project order, routes, and publication boundaries.

## Token ownership

`src/app/globals.css` owns semantic colors, layout, spacing, focus, responsive
rules, and motion. Light values live on `:root`; dark overrides live on
`:root[data-theme="dark"]`. Header, hero, footer, fields, and dock all consume
theme roles. `docs/brand-identity.md` lists the paired palette. Root `DESIGN.md`
and `.impeccable/design.json` record the same system for design tools.

The favicon and generated social image render outside document CSS; review them
separately after brand changes. Browser theme metadata is synchronized to the
resolved `--color-hero-bg` by the theme system.

## Surfaces and color

| Role | Tokens | Treatment |
|---|---|---|
| Canvas and panels | `--color-bg-*`, `--color-surface*` | Neutral warm white in light, neutral near-black in dark |
| Main red | `--color-brand-fill`, `--color-band-bg` | Solid `#c71616` actions, range panel, and approach hover panels in both themes |
| Brand text | `--color-brand-primary`, `--color-brand-emphasis` | Dark red in light; brighter readable red in dark |
| Header and hero | `--color-hero-*` | Complete light/dark backgrounds, ink, muted text, rules, and accents |
| Footer and fields | `--color-footer-*`, `--color-field-*` | Complete light/dark field, border, placeholder, and text families |
| Floating dock | `--color-dock-*` | White dock/dark active control in light; dark dock/light active control in dark |
| Structure and access | `--color-border*`, `--color-focus`, `--color-selection*` | Separators, visible focus, and selection |

Project rows have no positional opacity scale or per-project color assignment.
Reordering does not require color work. The legacy `--color-surface-maroon` name
resolves to a neutral panel. Main red is a solid color, not a progressively faded
project background or a red filter over media.

## Typography

- Space Grotesk (`--font-display`) supplies headings and large personal copy.
- Manrope (`--font-sans`) supplies prose and navigation.
- JetBrains Mono (`--font-mono`) supplies technical metadata.
- Fonts load through `next/font/google` in `src/app/layout.tsx`; fallback stacks
  remain centralized in CSS.
- The art-led hero uses the approved h1 at `clamp(2rem, 3vw, 3rem)` and line height
  `1.12`. The personal introduction follows at a larger editorial scale. This
  replaces the oversized three-line typographic hero.
- Selected Work uses a large centered heading; project titles use
  `clamp(1.75rem, 3vw, 2.75rem)`. Preserve component-specific scales.
- Homepage section and project numbers remain omitted. Approved approach step
  keys still render inside the grid.

## Page geometry and navigation

Homepage flow: art-led hero → portrait/personal introduction and current work →
Selected Work → split technical range → experience → open source → approach →
background → email-led contact close. Copy remains in `src/content/`.

Transparent red/chrome artwork fills most of the hero stage, with smaller
copy/actions at the lower left. Portrait and large introduction follow in a
split section. The range has a substantial solid-red left panel and neutral
copy/axis on the right. Approach places a heading beside a bordered two-column
grid: three steps and the approved boundary statement. Hover-capable devices
show full-red panels with light ink. Mobile stacks compositions in reading order.

`SiteHeader` stays a static identity/theme masthead. The root layout renders
`PrimaryNav` once before route content. The fixed bottom dock places Work and
Approach before U/N, About and Contact after it. All four labels remain visible
on mobile. The current homepage section has `aria-current="location"`; subroutes
retain homepage targets. Repeated anchor clicks still scroll.

Both marks preserve the original five-layer U/N expansion, geometry, 440ms
travel/reveal, and 300ms fades. Header logo height is 2.4rem; the dock uses the
same mark at 1.65rem with 0.5rem internal horizontal padding. Its home slot grows
from 3.5rem (3.25rem at 650px and below) to 7.5rem on mark hover/focus, moving
adjacent controls. At 650px and below, the expanded state uses two link rows;
the idle state stays one row. This requested width animation is intentional.

Shared width caps at 94rem; page edges and section spacing come from CSS. At
760px and below, edges are 1.25rem and standard section spacing is 4.5rem. Top
anchor padding is 1.5rem with no negative section margins. Bottom scroll padding
reserves 6rem plus safe area, or 8rem below the dock breakpoint.

## Content presentation

- All seven projects render in the same approved order as native `<details>`
  rows. `<summary>` exposes eyebrow, title, and plus icon. Opening reveals the
  existing summary, context, period, status, visibility, optional approved media,
  range, stack groups, and live/case-study links.
- Rows begin collapsed. Native Enter/Space operation and open-state semantics
  come from `<summary>`/`<details>`. The plus rotates when open. Links remain
  inside the expanded panel rather than inside the summary.
- Core stack, managed deployment/services, and integrations retain distinct
  content groups and publication meaning.
- Case studies, open source, acknowledgements, and status routes share the
  reading palette and shell. Acknowledgements keep their separate privacy gate.
- The red/chrome hero artwork is decorative generated media, not project proof,
  a replacement logo, or a real system. See [brand-artwork.md](brand-artwork.md)
  for the exact prompt and provenance paths.

## Interaction and accessibility

The labeled native theme select exposes System, Light, and Dark directly. Saved
manual choices take priority over OS changes; System follows future changes.
The resolved theme also updates native color-scheme and browser chrome.

Keep visible focus, usable touch targets, skip navigation, and dock clearance.
Contact-field boundaries exceed 3:1 against their adjacent surfaces in both
themes. Ordinary text targets 4.5:1; large text/meaningful graphics target 3:1.
Recalculate actual pairs after color changes.

Sections stay visible by default; no typing sequence gates the h1. Scroll-gated
technical-range fills retain reduced-motion final states. Reduced motion makes
scrolling immediate and removes transition duration without removing native
project disclosure behavior.

## Verification when changing this system

Run `npm run check`. Inspect desktop/mobile in both themes, affected project
routes, keyboard focus/disclosures, theme persistence/manual priority, reduced
motion, anchors, idle/expanded dock states, and privacy/unrelated diffs.
