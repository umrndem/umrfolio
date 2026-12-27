# Brand identity — Main red and neutral light/dark canvases

## Direction

Muhammad Umar Nadeem’s lettering leads the page and folds into his U/N mark.
The Alchemists informed the rhythm of the sections, persistent navigation
and choice of strong, flat accents. The site uses original drawings and
approved public copy. Main red anchors the opening, actions and technical
range. Work rows, diagrams, milestones and feedback reuse the illustration
palette against paper or charcoal.

## Core palette

`src/app/globals.css` is authoritative for these semantic bindings.

| Role | Light | Dark |
|---|---|---|
| Page / hero canvas | `#f6f6f2` | `#0c0c0c` |
| Secondary canvas | `#ffffff` | `#161616` |
| Panel | `#eaeae6` | `#1c1c1c` |
| Hover panel | `#e1e1dc` | `#252525` |
| Primary ink | `#111111` | `#f5f5f0` |
| Secondary ink | `#535353` | `#bcbcb6` |
| Muted ink | `#646464` | `#a3a39e` |
| Brand text / focus | `#b51313` | `#f15b59` |
| Main red fill / band | `#c71616` | `#c71616` |
| Filled hover | `#a81212` | `#a81212` |
| On-red ink | `#ffffff` | `#ffffff` |
| On-red supporting ink | `#ffe1df` | `#ffe1df` |
| General rule | `#cdcdca` | `#363636` |
| Strong rule | `#858580` | `#767676` |
| Footer background | `#eaeae6` | `#131313` |
| Footer rule | `#c2c2bc` | `#464646` |
| Contact band / type | `#c71616` / `#ffffff` | `#c71616` / `#ffffff` |
| Contact form surface | `#ffffff` | `#161616` |
| Field border | `#7b7b75` | `#767676` |
| Field hover border | `#535353` | `#a3a39e` |
| Dock background | `#ffffff` | `#111111` |
| Dock ink | `#151515` | `#f5f5f0` |
| Dock rule | `#cdcdca` | `#363636` |
| Dock active fill / ink | `#151515` / `#ffffff` | `#f5f5f0` / `#111111` |
| Display red / progress | `#d91811` | `#ff3527` |

The shared illustration palette includes lilac `#c3adff`, lime `#ccff49`,
rose `#fc9ccb`, gold `#ffca22`, sky `#9cbfff`, gray `#d4d4d4` and blue `#2044f2`. Use the
paired link tokens for small text. Dock hovers follow the section colors.

The deeper maroon token (`#701823`) remains available to existing secondary
surfaces. The main fill remains vivid red. The legacy `--color-surface-maroon`
role matches the neutral panel; no project-position color assignment remains.

## Assets and typography

The original U/N paths remain in the header and first dock tile. The header
retains its original timing. The dock expands with the adjoining controls
on a 480ms curve. Keep the slash and diagonal in agreement. See
[brand artwork](brand-artwork.md) for the mark, lettering and project art.

Saira sets the opening name at weight 800 with variable width.
Space Grotesk headings, Manrope prose and JetBrains Mono metadata establish
hierarchy. The footer email sits at a supporting size beside the social links.

## Use and boundaries

- Use substantial solid-red panels and artwork alongside neutral reading space.
- Keep project order independent of palette; do not restore a red opacity scale.
- Keep theme choices complete across header, hero, footer, fields, and dock.
- Preserve publication wording and private-work boundaries.
- Do not copy reference assets or present generated art as a factual artifact.
- Do not apply red filters to approved portrait/project imagery.

## Accessibility and themes

The Color theme menu exposes System, Light and Dark. A saved manual choice wins
over OS preference. System follows it. Bootstrap, hydrated control, native
color-scheme, and browser theme color share the resolved mode.

Target at least 4.5:1 for ordinary text and 3:1 for large text and meaningful
boundaries. Current form-border pairs exceed 3:1 in both themes. Recheck actual
adjacent surfaces after edits, including placeholders, active dock links, muted
text, and focus. Reduced motion leaves content and disclosures usable.

See `docs/design-system.md` for composition and `docs/theme-maintenance.md` for
behavior. Favicon/social-image renderers need separate review after brand edits.
