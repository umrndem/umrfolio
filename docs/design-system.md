# Design system — Charcoal and maroon

The December 2026 redesign pairs a charcoal introduction and closing contact
section with neutral reading surfaces and solid maroon interactions. The user
requested a blend of the existing identity and the reference at www.thealchemists.co,
including bottom navigation and removal of the fading red project backgrounds.
Approved content, project order, publication filters, and routes remain intact.

## Token ownership

All semantic colors, spacing, layout, responsive rules, focus, and motion live in
`src/app/globals.css`. Light tokens are on `:root`; dark overrides use
`:root[data-theme="dark"]`. Components consume these roles instead of defining
independent colors. `docs/brand-identity.md` records the core palette.

The favicon, generated social image, and browser theme metadata render outside
normal document CSS; review their corresponding palette values when changing
brand colors.

## Surfaces and color

| Role | Tokens | Treatment |
|---|---|---|
| Reading canvas | `--color-bg-primary`, `--color-bg-secondary` | Off-white and white in light; charcoal neutrals in dark |
| Editorial panels | `--color-surface`, `--color-surface-hover` | Neutral in both themes |
| Brand interaction | `--color-brand-fill`, `--color-brand-fill-hover`, `--color-on-brand` | Solid maroon with white text |
| Introduction and closing stage | `--color-hero-*`, `--color-footer-*` | Charcoal with dedicated light ink |
| Floating navigation | `--color-dock-*` | Charcoal dock, light active state |
| Structure and access | `--color-border*`, `--color-focus`, `--color-selection*` | Separators, visible focus, themed selection |

Project cards use neutral surfaces throughout. There is no index-based opacity
scale, per-project palette, `data-surface`, or `data-ink` contract. Reordering or
adding a project does not require color assignment. Featured status remains
content-driven and does not imply different publication rights.

The legacy semantic name `--color-surface-maroon` now resolves to a neutral
surface; it does not authorize reintroducing pink or red-tinted reading panels.

## Typography

- **Display:** Space Grotesk, `--font-display`, for the principal headings.
- **Body:** Manrope, `--font-sans`, for prose and navigation.
- **Utility:** JetBrains Mono, `--font-mono`, for technical metadata.
- All three use `next/font/google` in `src/app/layout.tsx` and are served as
  local build assets. Keep fallback stacks centralized in the CSS tokens.
- The existing U/N identity uses outlined vector paths. Both masthead and dock
  reuse its original five-layer hover/focus expansion, with 440ms travel/reveal
  and 300ms fades. The masthead retains its original 2.4rem logo height; the dock
  scales the same geometry to 1.65rem. There is no persisted expanded state.
- Headings use fluid sizes, deliberate line breaks, and balanced wrapping.
  Ordinary paragraphs remain constrained to a readable measure.
- Homepage section and project numbers are omitted; the published project order
  remains the narrative order.

## Page geometry and navigation

The homepage flow is introduction → current work → selected work → technical
range → experience → open source → approach → background → contact. Copy remains
owned by the existing `src/content/` modules.

`SiteHeader` is a static masthead with the mark, identity, location, and theme
control. `PrimaryNav` is rendered once by the root layout before route content.
Its `.site-dock` floats near the bottom on every route and at every width. The
central U/N home mark sits between Work/Approach and About/Contact. It reuses
the original five-layer hover/focus expansion. The dock widens with the mark
and moves its buttons outward; at 650px and below, the expanded state uses two
rows around the wordmark while preserving the compact idle state. The U/N mark
and all four labels remain visible at every width; there is no hamburger
requirement. The home slot has 0.5rem horizontal internal padding and grows from
3.5rem (3.25rem at 650px and below) to 7.5rem over the same 440ms reveal duration.
Safe-area spacing and footer clearance keep the dock usable without covering the
last interactive content.

The dock uses existing targets from `src/content/navigation.ts`. The current
homepage section is indicated visually and with `aria-current="location"`.
Subroutes retain links back to homepage targets without inventing an active
section. Repeated anchor clicks still scroll to their target.

Anchor spacing is `html { scroll-padding-top: var(--header-offset) }`, with
`--header-offset: 1.5rem`. Bottom scroll padding reserves 6rem plus the device
safe area, increasing to 8rem at 650px and below for the expanded two-row dock.
Anchored sections have no negative scroll margins: there is no sticky top header
to compensate for.

Use the fluid `--page-edge`, `--page-width`, `--section-space`,
`--section-space-tight`, and `--footer-space` values from CSS. Do not hardcode a
second geometry system in a component.

## Content presentation

- Project titles and arrows lead a continuous editorial project list. Context,
  period, status, technical range, curated stack groups, and approved live/case
  links remain available.
- Core technologies, deployment/services, and security integrations retain
  separate content groups. Neutral styling does not merge their meanings.
- Case studies, open-source contributions, acknowledgements, and status routes
  inherit the same reading palette, typography, navigation, and contact close.
- Acknowledgements remain a separate privacy-gated route, linked quietly in the
  footer. Preserve the approved faith foundation and public display forms.
- Existing approved portrait and project media remain the only subject imagery.
  A visual redesign does not approve new private-work screenshots or claims.

## Interaction and accessibility

Use semantic links and buttons with clear labels, visible hover and keyboard
focus, and touch targets that remain usable at narrow widths. The skip link
reaches `#main-content`. Native selection, caret, controls, and scrollbars follow
the token system. Do not rely on color alone for the current section or project
publication state.

The hero portrait has one entrance; the headline renders immediately without a
typing sequence. Section `.reveal` content is visible by default. The technical
range retains its scroll-gated fill to explain supported areas rather than
proficiency. Keep motion restrained and honor `prefers-reduced-motion: reduce`
for smooth scrolling, entrances, transitions, and hover transforms.

## Verification when changing this system

Run `npm run check`. Inspect desktop and mobile in light and dark, keyboard
focus and the skip link, reduced motion, bottom-dock clearance, anchor navigation,
all affected case-study routes, and the diff for privacy and unrelated edits.
Check ordinary text at 4.5:1 and large text/meaningful graphics at 3:1 against
their actual adjacent surfaces. Do not infer contrast from the page canvas alone.
