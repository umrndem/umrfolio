---
name: "Umar Portfolio"
description: "Main-red and chrome personal studio with complete neutral light/dark themes."
colors:
  red: "#c71616"
  red-hover: "#a81212"
  red-ink-light: "#b51313"
  red-ink-dark: "#f15b59"
  deep-maroon: "#701823"
  on-red-muted: "#ffe1df"
  paper: "#f6f6f2"
  white: "#ffffff"
  surface-light: "#eaeae6"
  surface-hover-light: "#e1e1dc"
  ink-light: "#111111"
  secondary-light: "#535353"
  muted-light: "#646464"
  rule-light: "#cdcdca"
  rule-strong-light: "#858580"
  charcoal: "#0c0c0c"
  secondary-surface-dark: "#161616"
  surface-dark: "#1c1c1c"
  surface-hover-dark: "#252525"
  ink-dark: "#f5f5f0"
  secondary-dark: "#bcbcb6"
  muted-dark: "#a3a39e"
  rule-dark: "#363636"
  rule-strong-dark: "#767676"
  footer-dark: "#131313"
  footer-rule-light: "#c2c2bc"
  footer-rule-dark: "#464646"
  field-border-light: "#7b7b75"
  dock-ink-light: "#151515"
  dock-muted-light: "#545450"
  dock-rule-light: "#b8b8b2"
typography:
  display:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
    fontSize: "clamp(2rem, 3vw, 3rem)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.035em"
  introduction:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
    fontSize: "clamp(1.75rem, 3.1vw, 2.75rem)"
    lineHeight: 1.27
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
    fontSize: "clamp(2.8rem, 5.4vw, 5rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  work-heading:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
    fontSize: "clamp(3.75rem, 10vw, 8rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.75rem)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Manrope, Arial, Helvetica, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.55
  label:
    fontFamily: "JetBrains Mono, \"Courier New\", monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.075em"
  action:
    fontFamily: "Manrope, Arial, Helvetica, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
  navigation:
    fontFamily: "Manrope, Arial, Helvetica, sans-serif"
    fontSize: "0.875rem"
  contact-email:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
    fontSize: "clamp(2rem, 7vw, 7rem)"
    lineHeight: 1.1
    letterSpacing: "-0.04em"
rounded:
  square: "0"
  button: "0.2rem"
  theme-control: "0.25rem"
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
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    rounded: "{rounded.button}"
    padding: "0.8rem 1.3rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.red-hover}"
  button-inverse-light:
    backgroundColor: "{colors.ink-light}"
    textColor: "{colors.surface-light}"
    rounded: "{rounded.button}"
    padding: "0.8rem 1.3rem"
    height: "3.25rem"
  button-inverse-dark:
    backgroundColor: "{colors.ink-dark}"
    textColor: "{colors.footer-dark}"
    rounded: "{rounded.button}"
    padding: "0.8rem 1.3rem"
    height: "3.25rem"
  button-outline:
    textColor: "{colors.ink-light}"
    padding: "0.7rem 1rem"
    height: "2.75rem"
  contact-input-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.square}"
    padding: "0.85rem 0.9rem"
  contact-input-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.square}"
    padding: "0.85rem 0.9rem"
  theme-select-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.theme-control}"
    padding: "0.35rem 0.4rem"
    height: "2.75rem"
  theme-select-dark:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.theme-control}"
    padding: "0.35rem 0.4rem"
    height: "2.75rem"
  bottom-dock-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.dock-ink-light}"
    typography: "{typography.navigation}"
    rounded: "{rounded.dock}"
    padding: "0.45rem"
  bottom-dock-dark:
    backgroundColor: "{colors.ink-light}"
    textColor: "{colors.ink-dark}"
    typography: "{typography.navigation}"
    rounded: "{rounded.dock}"
    padding: "0.45rem"
  project-row:
    typography: "{typography.title}"
    rounded: "{rounded.square}"
    padding: "1.5rem 0"
    height: "8rem"
  approach-panel:
    rounded: "{rounded.square}"
    padding: "2rem"
  approach-panel-hover:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
  range-panel:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
    rounded: "{rounded.square}"
    padding: "clamp(2rem, 4vw, 4rem) var(--page-edge)"
---

# Design System: Umar Portfolio

## Overview

**Creative North Star: "The Personal Studio"**

Transparent red/chrome sculpture leads into a large personal introduction and
compact project disclosures. Main red carries substantial panels and interaction
states; neutral light/dark canvases give the work clear reading space. The
original U/N mark and approved portrait retain the portfolio's identity.

This records the corrected December 2026 implementation. CSS owns runtime tokens;
frontmatter records reusable values and the sidecar carries previews, motion,
and responsive metadata. Factual claims and publication authority remain in the
content and privacy records. Reference structure informed composition; no
reference imagery, identity, copy, or commercial claims were imported.

**Key Characteristics:**

- Art-led opening with smaller approved h1 and larger personal copy after it.
- Solid main-red panels and full-red approach hover states.
- Complete light/dark header, hero, footer, form, and dock families.
- Native project disclosures and explicit System/Light/Dark selection.
- Original animated U/N mark in header and smaller expanding bottom dock.

## Colors

Main red and chrome media interrupt neutral light/dark reading surfaces.

### Primary

- **Main Red:** solid actions, range panel, and full approach hover panels. Its
  hover role darkens; supporting light ink remains distinct from body ink.
- **Brand Ink:** darker red supports light-theme text; brighter red supports
  dark-theme emphasis. Deep maroon remains a secondary existing role.

### Neutral

- **Paper / white / light panels:** light canvas, fields, footer, and dock roles.
- **Charcoal / dark panels:** dark canvas, inset surfaces, fields, and footer.
- **Paired ink and rules:** preserve the dedicated footer, field, and dock roles;
  do not hardcode a permanent charcoal stage in Light mode.

**The Solid Red Rule.** Use main red for substantial panels, art, and interaction;
keep project order independent of color and do not restore faded-red surfaces.

Frontmatter contains primitives; components bind semantic CSS roles for the
selected theme. See `docs/brand-identity.md` for exact paired bindings. Transparent
art is composited over the real canvas without a baked background or theme filter.

## Typography

**Display Font:** Space Grotesk, with Manrope and sans-serif fallback.
**Body Font:** Manrope, with Arial, Helvetica, and sans-serif fallback.
**Label/Mono Font:** JetBrains Mono, with Courier New and monospace fallback.

The hero display role is deliberately smaller than the work-heading role; the
art leads the first viewport. Introduction, project title, section heading, and
large contact email each have their own recorded scale. Body text stays readable;
expanded project summaries use a 60ch measure and 1.75 line height. Fonts load
through `next/font/google` in the root layout.

At 760px and below, hero type uses `clamp(1.85rem, 7vw, 2.75rem)`, project titles
use `clamp(1.5rem, 6vw, 2rem)`, and the contact email uses
`clamp(1.4rem, 6vw, 2.5rem)`. Preserve readable wrapping and component hierarchy.
There is no typing sequence or forced three-line hero.

## Layout

The shared container caps at 94rem. The hero is an isolated art stage with
lower-left copy; the next section pairs a narrower portrait column with a broad
personal introduction. Selected Work has a large centered heading and compact
rows within a 74rem list. Technical range pairs a red left panel with copy and
axis on the right. Approach places its heading beside a bordered two-column
content grid. Background and email-led contact complete the sequence.

At 1100px, major columns narrow/stack where needed. At 760px, principal grids
stack, page edge becomes 1.25rem, and standard section spacing becomes 4.5rem.
The portrait crop changes from 4/5 to 5/4; artwork uses the existing mobile inset.
Keep the approved content order while changing layout.

The static masthead and fixed bottom dock appear on all routes. Work/Approach
sit before the U/N home mark; About/Contact follow. All four labels stay visible.
The original mark expansion grows the center slot from 3.5rem (3.25rem below
650px) to 7.5rem. Below 650px only the expanded state reflows links into two rows.
Preserve this requested geometry and focus behavior.

Top anchor padding is 1.5rem with no negative section margins. Bottom scroll
padding reserves 6rem plus safe area, increasing to 8rem below the dock breakpoint.
Footer clearance keeps final controls above the floating navigation.

## Elevation & Depth

Reading surfaces stay flat, grouped by rules and neutral tonal changes. The dock
alone uses the structural shadow `0 8px 28px var(--color-shadow)`. Sculptural
red/chrome depth comes from the generated artwork rather than CSS card stacks.
The portrait has no tilted backing plane or entrance animation in this revision.

## Shapes

Project rows, range/approach panels, and contact fields are square. Buttons have
slightly softened corners; the dock has a generous outer radius and smaller
inset link radii. A circular disc indicates theme mode. Keep thin separators and
the original U/N vector paths; artwork is decorative rather than a new emblem.

## Components

### Buttons

Primary actions use main red and white ink with a darker hover. The historical
light/inverse variant now binds to footer roles in each theme. Public live links
use a stronger outline. Text links remain underlined; general focus is an offset
3px outline. Controls may grow when labels wrap.

### Cards / Containers

Projects are native `<details>` rows with a `<summary>` containing eyebrow,
title, and plus icon. They begin collapsed; Enter/Space opens the existing facts,
optional approved media, range, stack groups, and links. A 45-degree plus rotation
indicates the open state. The summary has visible focus and no nested links.
Do not replace native disclosure with custom clickable containers.

Approach has three approved steps and a boundary statement in a bordered grid.
Hover-capable pointers fill the entire panel with main red and light supporting
ink. This is a substantial block color treatment, not a small accent.

### Chips

Technology badges retain local approved marks and compact monospace labels.
Core stack, deployment/services, and integrations remain distinct. Tags convey
content; they are not selectable filters.

### Inputs / Fields

Contact fields have persistent labels, square themed fills, and dedicated
borders/placeholder text. Borders exceed 3:1 against adjacent field/footer
surfaces in both themes. Hover strengthens boundaries; focus adds a 2px accent
outline. Textareas resize vertically. Disabled controls use reduced opacity and
a wait cursor; status text retains the existing error role.

The theme control is a labeled native select with System, Light, and Dark
options and a decorative split/hollow/filled disc. Saved manual mode wins over
OS preference. Bootstrap and hydrated updates synchronize root mode/theme,
native color-scheme, and browser chrome with the actual hero canvas.

### Navigation

Inactive dock labels use muted ink; hover uses a themed panel; the current
homepage section uses inverse fill/ink and `aria-current="location"`. Subroutes
retain homepage anchors. Preserve repeat-anchor scrolling and home-to-top action.
Header and dock share original five-layer hover/focus expansion, 440ms travel
and reveal, and 300ms fades. Header mark height stays 2.4rem; dock mark stays
1.65rem with 0.5rem horizontal padding. Adjacent controls move as the bar expands.

### Decorative artwork and motion

The transparent hero sculpture is generated decoration with empty alt text and
an `aria-hidden` wrapper. Tracked source, exact prompt, and provenance are in
`docs/brand-artwork.md`; no reference assets were copied. Never present it as a
logo, project evidence, or depiction of a real system.

Sections render visibly by default. Technical-range fills animate once when in
view. State transitions are short; U/N retains its original timing. Reduced
motion makes scroll immediate and collapses durations while preserving content,
final range state, and native disclosure operation.

## Do's and Don'ts

### Do:

- **Do** use the actual semantic light/dark roles across every major surface.
- **Do** give main red substantial presence in art, panels, and hover states.
- **Do** preserve native project disclosure, approved facts, order, and links.
- **Do** keep original U/N motion, dock geometry, focus, and mobile clearance.
- **Do** retain exact-prompt provenance and decorative-only artwork meaning.

### Don't:

- **Don't** keep header, hero, footer, or dock permanently dark in Light mode.
- **Don't** restore faded-red project surfaces or assign color by project order.
- **Don't** replace the native theme select with an ambiguous cycling control.
- **Don't** gate content with typing/reveals or fabricate portfolio evidence.
