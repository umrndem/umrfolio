# Decorative brand artwork

## Purpose and publication boundary

The red/chrome ribbon is AI-generated decorative artwork for the homepage hero.
It is not the U/N identity mark, project evidence, a real interface, or a depiction
of a professional system. Generation used text art direction only; no reference
website media or source assets were copied.

The homepage uses empty alt text inside an `aria-hidden` decorative container.
Approved headline, actions, portrait, and project facts retain separate meaning.
This asset does not approve other generated or private-work media for publication.

## Files and provenance

| Path | Role |
|---|---|
| `public/images/identity/red-ribbon.webp` | Public transparent hero derivative, 1536 × 1024 |
| `public/images/identity/red-ribbon.webp.json` | Public exact-prompt sidecar for the WebP |
| `.impeccable/assets/red-ribbon.png` | Tracked transparent full-resolution source PNG |
| `.impeccable/assets/red-ribbon.json` | Exact prompt, generation method/date, source path, purpose, export settings, and verification record |

Generated on 8 December 2026 with the built-in `image_gen` tool using
`transparent_background: true`. The source is RGBA; the WebP preserves alpha at
quality 94, method 6. The source PNG carries the exact prompt in a `tEXt` metadata
field; WebP uses the JSON sidecar. The provenance record also preserves the full
prompt without relying on tool history.

The prompt requests one continuous sculptural ribbon, main-red inner surfaces
(`#c71616`), polished chrome exterior, and a smoked-glass fold. It excludes text,
letters, U/N, emblems, people, interfaces, grids, watermarks, invented project
imagery, and backgrounds. Read the JSON for the exact prompt when regenerating;
this paragraph is only a summary.

## Maintenance

1. Preserve source PNG and exact prompt when producing a new derivative. Update
   provenance and prompt sidecar together.
2. Inspect alpha edges on light/dark hero canvases. Do not bake in checkerboard,
   backdrop, floor, background shadow, or glow.
3. Keep the sculpture decorative and distinct from the U/N vectors.
4. Review exported files for text, private information, and unwanted metadata.
   Every file in `public/` is reachable after deployment.
5. Inspect desktop/mobile framing and headline/action readability. Follow
   `docs/design-system.md`; run `npm run check` after implementation changes.

Source and derivative are intentionally tracked. Temporary composites and QA
captures are local review artifacts, not runtime inputs.
