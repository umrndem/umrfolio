# Brand identity — Charcoal and maroon

## Direction

The user-approved December 2026 direction blends the portfolio’s existing U/N
identity and maroon family with the restrained dark surfaces and bottom
navigation of www.thealchemists.co. The portfolio retains its own content and approved
assets. Reference imagery, copy, and commercial claims are not imported.

Charcoal establishes the introduction, masthead, contact close, and floating
dock. Neutral light or dark reading space carries project narratives. Solid
maroon is concentrated in actions and evidence marks, with a lighter related
accent on charcoal. Project backgrounds no longer fade through red tints.

The distinguishing interaction is the shared bottom dock: it stays available
while the visitor moves through the work, approach, background, and contact.
Work/Approach and About/Contact flank the central U/N home mark.
Large Space Grotesk headings provide contrast with Manrope prose and measured
JetBrains Mono metadata. The existing outlined U/N mark remains recognizable.

## Core palette

`src/app/globals.css` is authoritative for every token and responsive rule.

| Role | Light | Dark |
|---|---|---|
| Page canvas, `--color-bg-primary` | `#f2f1ee` | `#151715` |
| Secondary ground, `--color-bg-secondary` | `#ffffff` | `#1c1f1a` |
| Panel, `--color-surface` | `#e9e8e4` | `#22251f` |
| Hover panel, `--color-surface-hover` | `#e1e0dc` | `#2a2e25` |
| Primary ink, `--color-text-primary` | `#191a19` | `#efefe8` |
| Secondary ink, `--color-text-secondary` | `#545650` | `#bdc1b4` |
| Muted ink, `--color-text-muted` | `#62645d` | `#a0a695` |
| Brand text/marks, `--color-brand-primary` | `#b52b38` | `#e66a73` |
| Filled action, `--color-brand-fill` | `#b52b38` | `#b52b38` |
| Filled hover, `--color-brand-fill-hover` | `#962330` | `#962330` |
| On-brand ink, `--color-on-brand` | `#ffffff` | `#ffffff` |
| Focus, `--color-focus` | `#b52b38` | `#ed8990` |

The shared stage tokens are `--color-hero-bg: #151715`,
`--color-hero-ink: #efefe8`, `--color-hero-muted: #b5b8ab`, and
`--color-hero-accent: #e66a73`. The dock uses `--color-dock-bg: #22251f`
with `--color-dock-ink: #efefe8` and a light active control. Footer controls
use dedicated light text, placeholder, border, and error tokens against charcoal.

The semantic token `--color-surface-maroon` is retained for existing consumers
but now matches neutral `--color-surface`. No project-position color module
remains.

## Use and boundaries

- Preserve neutral reading surfaces and one solid maroon action family.
- Do not add a red opacity progression, gradient text, saturated project fills,
  background grid, or red image filter.
- Keep publication status explicit in wording, independent of palette.
- Keep profile and project imagery faithful to the approved originals.
- Avoid copying the reference’s assets, identity, or factual claims.
- Preserve the separate privacy boundaries for professional case studies and
  personal acknowledgements.

## Accessibility and themes

Both themes use semantic CSS roles and the existing pre-paint bootstrap. The
masthead, hero, dock, and contact close keep their charcoal stage in both modes;
reading surfaces respond to the selected theme. The theme control cycles
system, light, and dark; a saved explicit choice wins over system preference.

Maintain WCAG AA contrast targets: ordinary text at least 4.5:1, large text and
meaningful graphical boundaries at least 3:1. Verify actual foreground/background
pairs, including dock active states, muted metadata, form placeholders, range
marks, and focus rings. Existing historical palette ratios do not certify the
new system. Reduced motion must leave all content visible.

See `docs/design-system.md` for composition and `docs/theme-maintenance.md` for
behavior and verification. The favicon and social image use their own renderers;
review those files when changing identity colors.
