# Portfolio artwork

## Identity and name

`src/components/brand-logo-paths.ts` owns the U/N geometry and the outlined MR
and DEM segments. Both header and bottom navigation render `LogoMark`. The
bottom tile opens along the slash in that drawing. The left edge rises 170
units while moving 44 units right. Keep `atan2(-44, 170)` in sync with the path.

`KineticName` draws the accessible heading from `profile.name`. It loads
[Saira](https://fonts.google.com/specimen/Saira) with the `wdth` axis.
`src/lib/lettering.ts` stores the 800-weight ink widths and bearings at
50, 75, 100 and 125. Recheck these measurements if the typeface changes.
Each row shares its available width between glyphs. The SVG layouts are
about 1200 × 388 and 600 × 492. Keep four units of clearance above the
capitals and allow the SVG to paint beyond its edge to prevent hairlines
during width changes. Unrecognized names or a failed font load fall back to
ordinary text.

`src/lib/lettering.ts` fits the U, slash and N to Saira at those widths.
Each outline follows the absolute commands in `brandLogoPaths`. Keep the
control points in that order when updating the mark. The three paths stay
visible as their shapes and positions converge on the logo. On narrow
screens, the N moves across before the U and slash descend.

`src/systems/animate-lettering.ts` damps the scroll response of the drawing.
Check a quick wheel step, a slow drag and a reversal halfway through the
fold. The final paths must match the header mark exactly. Reduced motion
leaves the full name in place.

## Project artwork

The following original SVG illustrations describe each project using elements
from its public description. All use the same 600 × 540 viewBox. They are
decorative and excluded from the accessibility tree. They contain no private
screens, live records, sample metrics or claims of performance.

| Slug | Illustration | Drawing module |
|---|---|---|
| `ets-website` | Publishing a page to the web | `Publishing.tsx` |
| `sentinel` | A locked folder for controlled access | `Publishing.tsx` |
| `dua-ac` | An open book with bilingual lettering | `Publishing.tsx` |
| `xm6bar` | Sony WH-1000XM6 in three-quarter view with folding hinges and ten equalizer bars | `Audio.tsx` |
| `snakinesis` | Head tracking and a pixel snake | `Simulations.tsx` |
| `rideflow` | A cab following a route across a street map | `Simulations.tsx` |
| `datapulse` | An analytical chart with a dashed forecast | `Analytics.tsx` |
| `financial-tick-pipeline` | A CSV file and grouped ticks | `Analytics.tsx` |

Register new drawings by slug in `src/components/ProjectArtwork.tsx`. Modules
under `src/components/artwork/` use the CSS roles exposed by `inks.ts`. Set
those roles on `[data-project]` in `src/app/globals.css`. Each homepage row
defines its drawing once in a zero-size SVG. Keep this SVG outside the
responsive links and disclosures so hiding either one leaves gradients
available to every `<use>` in the row, touch link and large preview.
Case studies render their own drawings. Inspect both sizes, the next-project
link, and both themes. Keep gallery assets subject to the separate
[asset approval process](assets-guide.md).

## Technology badges

The [local asset credits](../public/icons/technologies/notices.txt) cover the
Prophet and Pillow marks and the Tabler icons used for POSIX IPC, pthreads,
Objective-C, AppKit and IOBluetooth. Keep the technology names
visible beside or below them. The homepage filters each stack using
`homepageTechnologies` and aligns the groups in one row. The case study
retains the full stack, with separate headings for services and integrations.

## Other graphics

`ApproachDiagram` pairs three icons with original illustrations of a sketch,
system layers and a code check. The pencil moves, the layers assemble and
the check draws when the corresponding step becomes current. The same icons
mark the compact path on short screens.

`LinkArrow` draws directional arrows as SVG. The compact case-study contents
rotate a Unicode right arrow (U+2192) by 45 degrees. The email footer uses
the same text character without rotation. Keep emoji variants out of links.

The original envelope SVG in `SiteFooter` tracks field completion and
delivery. Keep its animation decorative and preserve the form’s text feedback.
The contact email uses static PNG exports of this envelope and the U/N mark
under `public/images/email/`. Keep the older `public/email-header.png`
available for messages sent before the redesign.
`SocialProfileLink` contains the locally embedded GitHub, LinkedIn and Instagram
paths from [Bootstrap Icons](https://icons.getbootstrap.com/) v1.13.1 with their
MIT notice. New social labels fall back to text until an icon is available.
The approved portrait remains in `profile.ts`. Local review captures have no
runtime role and stay out of `public/`.
