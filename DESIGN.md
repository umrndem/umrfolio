---
name: Umar Portfolio
description: Charcoal and maroon personal studio, with neutral editorial reading surfaces.
colors:
  maroon: "#b52b38"
  maroon-hover: "#962330"
  maroon-deep: "#711f2b"
  rose: "#e66a73"
  rose-hover: "#ed8990"
  paper: "#f2f1ee"
  white: "#ffffff"
  surface-light: "#e9e8e4"
  ink-light: "#191a19"
  secondary-light: "#545650"
  muted-light: "#62645d"
  rule-light: "#cccec5"
  rule-strong-light: "#91948a"
  charcoal: "#151715"
  secondary-surface-dark: "#1c1f1a"
  surface-dark: "#22251f"
  ink-dark: "#efefe8"
  secondary-dark: "#bdc1b4"
  muted-dark: "#a0a695"
  rule-dark: "#3a3f33"
  rule-strong-dark: "#727b66"
  stage-muted: "#b5b8ab"
  stage-rule: "#3a3d35"
  dock-muted: "#c2c6b7"
  dock-rule: "#4b5043"
  footer-accent: "#f0a5ab"
  footer-text: "#bfc1b8"
  footer-rule: "#50524a"
  field-background: "rgb(255 255 255 / 0.06)"
typography:
  display:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
    fontSize: "clamp(3.5rem, 7.1vw, 6rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
    fontSize: "clamp(2.8rem, 5.4vw, 5rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
    fontSize: "clamp(2.25rem, 4.25vw, 4.1rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Manrope, Arial, Helvetica, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.55
  label:
    fontFamily: 'JetBrains Mono, "Courier New", monospace'
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.075em"
  action:
    fontFamily: "Manrope, Arial, Helvetica, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 600
  navigation:
    fontFamily: "Manrope, Arial, Helvetica, sans-serif"
    fontSize: "0.875rem"
rounded:
  square: "0"
  control: "0.4rem"
  dock-link: "0.75rem"
  dock: "1.15rem"
  circle: "50%"
spacing:
  page-edge: "clamp(1.25rem, 4.5vw, 5rem)"
  section: "clamp(5rem, 9vw, 9rem)"
  section-tight: "clamp(3.5rem, 6vw, 6rem)"
  footer: "clamp(4rem, 8vw, 8rem)"
components:
  button-primary:
    backgroundColor: "{colors.maroon}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.3rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.maroon-hover}"
  button-light:
    backgroundColor: "{colors.ink-dark}"
    textColor: "{colors.charcoal}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.3rem"
    height: "3.25rem"
  button-light-hover:
    backgroundColor: "{colors.footer-accent}"
  button-outline:
    textColor: "{colors.ink-light}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1rem"
    height: "2.75rem"
  contact-input:
    backgroundColor: "{colors.field-background}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "0.85rem 0.9rem"
  bottom-dock:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-dark}"
    typography: "{typography.navigation}"
    rounded: "{rounded.dock}"
    padding: "0.45rem"
  dock-link-active:
    backgroundColor: "{colors.ink-dark}"
    textColor: "{colors.surface-dark}"
    rounded: "{rounded.dock-link}"
    padding: "0.65rem 1.25rem"
  technology-tag:
    textColor: "{colors.secondary-light}"
    rounded: "{rounded.control}"
    padding: "0.65rem 0.9rem"
  project-row:
    textColor: "{colors.ink-light}"
    rounded: "{rounded.square}"
    padding: "clamp(2rem, 4vw, 4rem) 0"
---

# Design System: Umar Portfolio

## Overview

**Creative North Star: "The Personal Studio"**

Large, direct typography and charcoal stages frame a quiet editorial reading
system. Maroon carries action and identity; the existing U/N vector mark and
approved portrait keep the presentation personal. Neutral project rows let the
work remain the focus.

This records the implemented December 2026 system. Frontmatter captures reusable
values; `src/app/globals.css` owns their implementation and theme bindings.
Regenerate this file and `.impeccable/design.json` together after system changes.
Factual content and publication authority remain in the existing content and
privacy documents.

**Key Characteristics:**

- Charcoal introduction, masthead, contact close, and floating bottom dock.
- Neutral reading surfaces with solid maroon actions and rose accents.
- Space Grotesk headings, Manrope prose, and restrained monospace metadata.
- Wide editorial rows, clear separators, and generous fluid spacing.
- Visible content, short state transitions, and reduced-motion final states.

## Colors

Warm neutrals and green-tinted charcoals support a single maroon accent family.

### Primary

- **Maroon:** filled actions and light-theme emphasis. Its hover value darkens;
  the deeper value is the portrait's tilted backing plane.
- **Rose:** dark-theme brand text and charcoal-stage emphasis. Rose hover is the
  dark-theme link and focus color. Footer accent is softer for contact labels.

### Neutral

- **Paper, white, surface light:** light reading canvas, secondary canvas, and
  inset panels. Light ink, secondary, muted, and rule roles accompany them.
- **Charcoal, secondary surface dark, surface dark:** dark canvas, secondary
  canvas, and panels. Dark ink, secondary, muted, and rule roles accompany them.
- **Stage roles:** charcoal and dark ink remain constant across themes; stage
  muted and stage rule support the introduction and masthead.
- **Dock roles:** surface dark and dark ink remain constant across themes;
  dock muted and dock rule handle inactive labels and divisions.
- **Footer roles:** paper, footer text, footer rule, and translucent field
  background belong to the charcoal contact surface in both themes.

**The Solid Accent Rule.** Use solid maroon for actions and neutral surfaces for
project reading. Do not reintroduce progressively faded red project backgrounds.

Theme-aware components consume semantic CSS variables, not literal frontmatter
colors. Brand text switches to rose in dark mode; filled buttons retain maroon
and white. The legacy `--color-surface-maroon` role resolves to a neutral panel.

## Typography

**Display Font:** Space Grotesk, with Manrope and sans-serif fallback.
**Body Font:** Manrope, with Arial, Helvetica, and sans-serif fallback.
**Label/Mono Font:** JetBrains Mono, with Courier New and monospace fallback.

The pairing is spacious and direct. Medium-weight display text establishes
hierarchy; compact metadata provides a quieter technical register. Fonts load
through `next/font/google` in the root layout.

- **Display:** the frontmatter display role is the desktop homepage headline.
  Preserve its deliberate line breaks and short measure (12ch).
- **Headline:** section headings use the headline role and balanced wrapping.
- **Title:** project titles use the title role; the arrow sits beside the title.
- **Body:** the body role is the base. Project summaries open to line height
  (1.75) and a maximum measure (60ch); hero prose uses a shorter measure (46ch).
- **Label:** uppercase, tabular metadata uses the label role. Technology labels
  are smaller (0.6rem), not substitutes for readable body copy.

At tablet widths the hero type adjusts; at mobile widths it becomes
`clamp(3.25rem, 10.6vw, 5.5rem)`. Section and project titles also use their
existing mobile clamps. Case-study titles have a separate fluid scale. Reuse
these component rules rather than assigning one display size to every heading.

## Layout

The shared container caps at (94rem), using the fluid page edge and section
spacing in frontmatter. Layouts use asymmetric content columns rather than an
equal card grid. The desktop hero is (1.65fr / 0.85fr); project title/summary and
facts use (1.55fr / 0.75fr). Case-study composition uses a twelve-column hero and
an editorial sidebar/content division.

At (1100px), columns narrow and project footers stack. At (760px), principal
grids become single columns; page edges become (1.25rem), standard sections
(5rem), and tighter sections (3.5rem). The portrait changes from (4 / 5) to
(5 / 4), remains aligned to the right, and uses its existing crop. Keep content
order and readable wrapping intact.

The masthead is static. The global bottom dock is fixed on every route, centered
above the safe area; it occurs before route content in DOM order. All four
section labels and the U/N home mark stay visible at every width. Its compact
idle arrangement remains one row. When the center mark is hovered or receives
keyboard focus, its slot expands to (7.5rem) and the navigation makes room. At
(650px) and below, only this expanded state switches to two link rows around the
wordmark. The skip link still reaches the main content.

Preserve bottom scroll padding
`calc(6rem + env(safe-area-inset-bottom))`, footer clearance, and visible keyboard
targets above the dock. At (650px) and below, bottom scroll padding increases to
`calc(8rem + env(safe-area-inset-bottom))` for the expanded dock. Top anchor
padding is (1.5rem), without negative section scroll margins.

## Elevation & Depth

Reading surfaces stay flat. Rules and neutral tonal changes establish grouping;
cards do not lift on hover. The dock alone uses a structural floating shadow
(`0 8px 28px var(--color-shadow)`). The portrait's single tilted maroon plane
creates physical depth without a stack of decorative layers. The hero's large
spread shadow extends the charcoal background and is not a card elevation.

## Shapes

Editorial rows and contact fields are square. Buttons and image windows have
small softened corners; the dock has a more generous outer radius and smaller
inset link radii. Circular project arrows, range dots, and the theme disc are
purposeful exceptions. Keep separators thin (1px) and use the semantic rule
roles. The existing outlined U/N geometry remains the identity mark.

## Components

### Buttons

Primary actions are compact maroon rectangles with white text. The light variant
belongs on charcoal stages; the outlined variant supports public live links.
Frontmatter records padding and minimum heights; allow controls to grow when
text wraps. Hover changes tone; it does not add a large lift. Underlined text
links remain the quieter action. General keyboard focus is an offset outline
(3px); charcoal stages and the dock use rose focus.

### Cards / Containers

Projects form a continuous list of square editorial rows with a top rule, large
linked title and circular arrow, summary, facts, range, stack groups, and
actions. There is no per-project palette or index-dependent opacity. Hovering
the title fills its arrow with maroon and rotates it (45deg); reduced motion
removes the rotation. Inset case-study panels use neutral surface roles.

### Chips

Technology badges combine small approved local marks with quiet monospace
labels; text-only badges remain available. Case-study stack items add a thin
border and compact padding. Core stack, deployment, and integration groups keep
their existing distinction. These tags convey content, not selectable filters.

### Inputs / Fields

Contact fields use square translucent surfaces on charcoal, persistent labels,
and footer-colored borders and text. Hover strengthens the border; focus uses a
footer-accent outline (2px). Textareas resize vertically. Disabled submission
controls use reduced opacity (0.65) and a wait cursor; status text reserves space
and uses the existing error role when needed.

### Navigation

The bottom dock places Work/Approach before the U/N home mark and About/Contact
after it. Inactive labels are muted; hover adds a charcoal rule-colored surface;
the current homepage section has light fill, dark ink, and
`aria-current="location"`. Subroutes retain homepage targets without inventing
an active section. Preserve repeat-anchor scrolling and the home-to-top action.
Both masthead and dock reuse the original five-layer U/N expansion on hover or
keyboard focus without persisted state. Preserve the existing glyph geometry,
travel/reveal timing (440ms), and fade timing (300ms). The masthead retains its
original logo height (2.4rem); the dock scales the same mark to (1.65rem) and
adds internal horizontal padding (0.5rem). The dock center grows from (3.5rem),
or (3.25rem) at (650px) and below, to (7.5rem) over the same travel duration, moving
adjacent controls instead of covering them. Below the expansion breakpoint,
Work/Approach occupy the left column and About/Contact occupy the right around
the two-row wordmark stage.

### Portrait and technical range

The approved portrait has one entrance (900ms). Technical range fills animate
once after entering view (560ms), describing covered areas rather than
proficiency. State transitions generally take (160–240ms) with the shared
ease-out curve; both U/N marks use their existing longer reveal. Sections are
visible by default and the headline appears immediately. Reduced motion disables
smooth scrolling and resolves entrances, transitions, and range fills to their
final visible states.

## Do's and Don'ts

### Do:

- **Do** reuse semantic colors and geometry from `src/app/globals.css` in both themes.
- **Do** keep project rows neutral, separated by rules, and led by their titles.
- **Do** preserve bottom-dock clearance, all four mobile labels, and visible keyboard focus.
- **Do** show content immediately and honor reduced-motion final states.
- **Do** reuse the existing U/N mark and approved portrait geometry.

### Don't:

- **Don't** reintroduce progressively faded red project surfaces or assign colors by project order.
- **Don't** spread literal color values or a second spacing system through components.
- **Don't** add card elevation, typing sequences, or hidden-by-default reveal content.
- **Don't** treat a visual redesign as authority to expand portfolio claims or publish new media.
