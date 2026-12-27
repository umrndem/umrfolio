---
name: "Muhammad Umar Nadeem Portfolio"
description: "Kinetic lettering, flat project colors and a five-tile bottom navigation."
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
  dock-rule-light: "#cdcdca"
  lettering-light: "#d91811"
  lettering-dark: "#ff3527"
  lilac: "#c3adff"
  lime: "#ccff49"
  rose: "#fc9ccb"
  gold: "#ffca22"
  sky: "#9cbfff"
  gray: "#d4d4d4"
  blue: "#2044f2"
typography:
  display:
    fontFamily: "Saira, sans-serif"
    fontSize: "clamp(2rem, 8vw, 9rem)"
    fontWeight: 800
    lineHeight: 0.96
    letterSpacing: "-0.065em"
  introduction:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
    fontSize: "clamp(1.75rem, 3.5vw, 3.4rem)"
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
    fontSize: "clamp(3.75rem, 8.5vw, 8rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
    fontSize: "clamp(1.65rem, 3.1vw, 3rem)"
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
    fontSize: "min(3.1vw, 2.65rem)"
    fontWeight: 550
    lineHeight: 1.24
    letterSpacing: "-0.045em"
rounded:
  square: "0"
  button: "0.2rem"
  theme-control: "0"
  dock-link: "0"
  dock: "0"
  circle: "50%"
spacing:
  page-edge: "clamp(1.25rem, 4.5vw, 5rem)"
  section: "clamp(5rem, 9vw, 9rem)"
  section-tight: "clamp(3.5rem, 6vw, 6rem)"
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
    padding: "0.4rem 0"
  contact-input-dark:
    backgroundColor: "{colors.secondary-surface-dark}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.square}"
    padding: "0.4rem 0"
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
    padding: "0"
  bottom-dock-dark:
    backgroundColor: "{colors.ink-light}"
    textColor: "{colors.ink-dark}"
    typography: "{typography.navigation}"
    rounded: "{rounded.dock}"
    padding: "0"
  project-row:
    typography: "{typography.title}"
    rounded: "{rounded.square}"
    padding: "1.5rem 0"
    height: "8rem"
  approach-panel:
    rounded: "{rounded.square}"
    padding: "clamp(1.75rem, 3vw, 3.25rem)"
  approach-panel-first:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
  range-panel:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
    rounded: "{rounded.square}"
    padding: "clamp(2rem, 4vw, 4rem) var(--page-edge)"
---

# Muhammad Umar Nadeem

Set Muhammad Umar Nadeem’s name in Saira at weight 800. Vary the width
of individual letters on entry, pointer movement and touch. Keep the outer
edges fixed and fold the initials into the original U/N mark on scroll.
Keep the approved photo in the introduction and the header mark’s reveal.

Use a paper or charcoal ground with solid red actions. Each project has its
own illustration and solid color, tied to the slug. Repeat those colors in the
interactive range table, timeline, open source, How I build and social links.
Use Space Grotesk, Manrope and JetBrains Mono for the reading hierarchy.

Keep the How I build diagram pinned beside the steps within the reading
margins. Match the step titles to Experience and fill only the active step
with its color. On narrow and portrait displays the diagram sits above
the steps. Switch to a connected list when height is limited. Use the red
contact band to frame the theme-aware form and keep direct email available.

The bottom bar has five equal tiles at rest. U/N opens from the actual slash
angle on the same 480ms curve as the other links. Keep the theme menu labels
still and the selected check distinct from the highlighted option. In reduced
motion, retain the final content and usable controls.

Preserve the approved wording, public routes and privacy gates. Use
`docs/design-system.md` and `docs/brand-artwork.md` for implementation details.

## Layout and interaction

Match the original card measures at ordinary desktop widths. On wide
screens divide spare room between margins and gaps. Full-width backgrounds
remain continuous. Opening text fits the available height above the dock.

The red progress line covers the active home tile in reading order. Secondary
routes keep a neutral dock. Touch devices use direct project links, native
scrolling, brief feedback and a compact contact form. The address and arrow
share a row with social links on desktop and stack above them on phones.

The [design system](docs/design-system.md) explains the current scales,
CSS roles, input behavior, validation and artwork ownership.
