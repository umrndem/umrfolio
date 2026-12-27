# Design system

## Composition

The opening sets Muhammad Umar Nadeem’s full name in variable-width Saira.
The work statement and Selected work link sit below it. The portrait and current
work follow on the next screen. Keep the opening legible before hydration.
The Alchemists reference informed the page rhythm, use of colored illustrations
and global bottom navigation. The lettering, project drawings and copy belong
to this portfolio.

Sections and horizontal rules always span the viewport. Up to 94rem the page
uses `--page-edge`, with a 1.25rem minimum and device safe areas. Above that
measure, `--reading-edge` and `--spread` share the surplus across the margins
and column gaps. The open-source cards take the extra space as internal padding
so the entire tile remains clickable. The grid should preserve its original
line wraps at 1920px. The main type scale follows browser defaults through
ordinary desktop widths and increases gently on very large canvases.

The masthead and opening share `--opening-edge`. Fit the name to the space
remaining after its supporting line, action, dock and safe areas, using the
small viewport height to avoid movement as the browser chrome retracts.
Keep 1.5rem of clearance above section anchors. Center the acknowledgements
heading, breadcrumb and introduction as a group between the header and dock.

## Tokens and typography

`src/app/globals.css` owns layout, color, type, motion and focus. Light defaults
live on `:root` with overrides on `:root[data-theme="dark"]`. Keep the paired
[brand colors](brand-identity.md), `DESIGN.md` and `.impeccable/design.json`
aligned with reusable tokens. Check the separate favicon and social-image
renderers if the brand changes.

- Space Grotesk sets headings, statements and the email address. Manrope sets
  prose and navigation. JetBrains Mono sets metadata. `layout.tsx` loads these
  through `next/font`.
- Homepage and case-study headings start with the title. Keep numbers in
  the project list and compact contents navigation where they indicate order.
- The name uses two lines on wide screens and three on tall screens. Its
  accessible name comes from `profile.name`. Keep the ordinary text fallback.
  A single wave, taps and horizontal drags adjust glyph widths. Vertical swipes,
  pinch zoom and panning after zoom stay native. Static lettering is available
  with reduced motion.
- Use solid red for the range introduction and key actions. The canvas and
  reading panels follow the theme. Project colors follow slugs, so reordering
  projects leaves the palette intact.
- How I build uses the Open source heading scale and Experience role titles
  on desktop. Keep the diagram and steps inside the reading margins. Only
  the current step gets a solid fill. The guide stays pinned as the shorter
  steps pass its midpoint. Keep the scroll margins and progress timeline
  aligned with the height of this guide. At 900px wide and below, or on
  square and portrait screens, the steps scroll below it at full width.
  At heights under 551px, or under 650px with a width of 900px or less,
  use the connected list to leave room for the text.
- The ring links work by keyboard and touch. The arc follows scroll where
  view timelines are available. Reduced motion and older browsers use the
  current step to set the arc. Check that the final panel and guide leave
  together when Background appears.
- Touch milestones stay round and contribution icons stay upright while
  scrolling.

## Navigation

`SiteHeader` holds the original 2.4rem U/N, location, local time and theme menu.
The header mark retains its 440ms reveal and 300ms fades. `PrimaryNav` renders
a fixed, full-width row in reading order. U/N covers the opening and portrait.
Work includes the project index, technical range, experience and open source.
Approach, About and Contact each own their section. `useActiveSection` maps
each interval onto its tile, so the 3px red rule and active state cross the
same boundary. Each track follows its own tile through hover expansion. Other
routes have a single continuous progress line and no active global tile.
Case-study section links retain a separate local indicator.

The bottom mark is up to 2rem high. Its tile grows outward from 20% while the
four neighbors move with it. `--tile-motion` gives the section links and U/N
one 480ms easing curve. A single animated `--mark-open` value drives width,
magnification, the diagonal cut, and the position and visibility of the five
layers. The cut follows the actual slash. See [artwork](brand-artwork.md).
Check pointer reversals halfway through the animation as well as both endpoints.
A tap previews the wordmark and returns it to rest. Reduced motion leaves
the finished states available without zoom.

The [theme menu](theme-maintenance.md) uses stationary labels, three distinct
icons, a moving highlight and a check on the saved choice.

## Work and contact

- More projects uses a native disclosure after the initial rows. Show the
  count and keep the control in place when it opens. Each additional project
  uses the same illustration and controls as an initial row. The browser
  history entry remembers the open group and cards when returning with Back.
- Mouse and keyboard users can open native `details` rows. Hover, focus and
  opening a row select its illustration. At 961px and above the sticky preview
  also follows reading position. Only the current large preview can receive
  focus. Touch layouts through 1100px link the entire row to the case study.
  Keep all project titles, drawings and links visible without a first tap to
  reveal an action. Back should restore the reader’s position.
- With motion enabled, `::details-content` animates a single grid row in both
  directions. Individual cards take 440ms. More projects rolls all three
  rows together over 480ms in sync with its chevron. Keep the contents
  measurable through closing and the summary in place. Test reversing
  mid-roll and tabbing past a closed group with an expanded card inside.
  Reduced motion uses the native disclosure without a transition.
- With scripting disabled, show inline artwork, the full table with static
  column labels, the connected process steps and the direct email link.
  The theme menu, filters, copy control and verified form require scripts.
- The range table links each project to its case study. Select a column
  header to highlight and count exact matches. Select it again to reset.
  Individual diagrams connect adjacent covered
  points only. Keep core stack, managed services and integrations separate.
- Each case study uses its own illustration and a linked preview of the next
  project. The open-source page filters its approved local list by repository,
  number, title or summary.
- `ContributionTile` stores the point where the pointer enters. The color
  expands from there to all four edges. Keyboard focus starts at the icon.
- Contact uses white type on red and a white or dark form. Each valid field
  replaces its number with a checkmark and adds a line to the envelope.
  An invalid edit restores the number. With reduced motion the swap is
  immediate. Only confirmed delivery shuts the flap.
  The verification widget switches to compact below 300px of available width.
  Keep field feedback and the email copy fallback keyboard accessible.
- The address and arrow sit together at up to 2.65rem on desktop and 6cqi
  (up to 2.125rem) on smaller screens. Social icons reveal labels on hover
  and focus, show them alongside the icons on touch and open in new tabs.

## Verification

Run `npm run check`. Inspect mobile and desktop in both themes, opposite-OS
theme persistence, keyboard focus, repeated anchors, all project routes and
reduced motion. Check 4.5:1 contrast for body text and 3:1 for large text and
meaningful controls. Recheck the email gap on very wide and narrow screens.
Review the diff against [publication rules](privacy-and-publication.md).
