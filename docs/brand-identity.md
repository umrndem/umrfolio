# Brand identity — Main red and neutral light/dark canvases

## Direction

The corrected December 2026 direction preserves U/N and main red while adopting
the Alchemists reference's art-led opening, editorial statements, compact work
list, split bands, and bordered content grid. The reference supplies structure;
its imagery, copy, identity, commercial claims, and source assets are not imported.

Main red has substantial presence in the generated sculpture, technical-range
panel, and full approach hover panels. Neutral canvases support evidence and
reading. This corrects the first pass's permanent charcoal stages and small
maroon accents. All major surfaces now follow the selected theme.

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
| Field background | `#ffffff` | `#1c1c1c` |
| Field border | `#7b7b75` | `#767676` |
| Field hover border | `#535353` | `#a3a39e` |
| Dock background | `#ffffff` | `#111111` |
| Dock ink | `#151515` | `#f5f5f0` |
| Dock muted ink | `#545450` | `#bcbcb6` |
| Dock rule | `#b8b8b2` | `#464646` |
| Dock hover | `#eaeae6` | `#252525` |
| Dock active fill / ink | `#151515` / `#ffffff` | `#f5f5f0` / `#111111` |

The deeper maroon token (`#701823`) remains available to existing secondary
surfaces. The main fill remains vivid red. The legacy `--color-surface-maroon`
role matches the neutral panel; no project-position color assignment remains.

## Assets and typography

The outlined U/N vectors remain the mark in the header and expanding bottom
dock. Preserve original geometry and reveal/fade timing. The smaller padded dock
mark is the same animation. The transparent red/chrome ribbon is generated
decorative artwork, not a logo, private-work screenshot, or project evidence.
Source, exact prompt, export, and provenance are in
[brand-artwork.md](brand-artwork.md). Approved portrait/project assets retain
their existing meaning.

Space Grotesk headings, Manrope prose, and JetBrains Mono metadata establish
hierarchy. Large statements and the email close balance the smaller hero h1.
Follow component scales rather than applying one display size everywhere.

## Use and boundaries

- Use substantial solid-red panels and artwork alongside neutral reading space.
- Keep project order independent of palette; do not restore a red opacity scale.
- Keep theme choices complete across header, hero, footer, fields, and dock.
- Preserve publication wording and private-work boundaries.
- Do not copy reference assets or present generated art as a factual artifact.
- Do not apply red filters to approved portrait/project imagery.

## Accessibility and themes

The native select exposes System, Light, and Dark. A saved manual choice wins
over OS preference; System follows it. Bootstrap, hydrated control, native
color-scheme, and browser theme color share the resolved mode.

Target at least 4.5:1 for ordinary text and 3:1 for large text and meaningful
boundaries. Current form-border pairs exceed 3:1 in both themes. Recheck actual
adjacent surfaces after edits, including placeholders, active dock links, muted
text, and focus. Reduced motion leaves content and disclosures usable.

See `docs/design-system.md` for composition and `docs/theme-maintenance.md` for
behavior. Favicon/social-image renderers need separate review after brand edits.
