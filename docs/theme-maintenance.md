# Light and dark theme maintenance

The portfolio uses two complete semantic CSS palettes and a labeled theme
menu. There is no theme package or duplicated component tree.

## Files involved

| File | Responsibility |
|---|---|
| `src/app/globals.css` | Light `:root` tokens, dark overrides, and themed components |
| `src/systems/theme.ts` | Types, mode validation, storage key, pre-paint bootstrap, browser-color synchronization |
| `src/components/ThemeToggle.tsx` | System/Light/Dark combobox and listbox, restore/persistence, OS listener |
| `src/app/layout.tsx` | Bootstrap in head, initial color-scheme/browser metadata |
| `src/app/icon.svg` | Static identity colors outside document CSS |
| `src/app/opengraph-image.tsx` | Social-image colors outside document CSS |

## Initialization flow

```mermaid
flowchart TD
  A[Document head] --> B[Read umrfolio-theme]
  B --> C{Supported stored mode?}
  C -- no --> D[Use system]
  C -- yes --> E[Use saved mode]
  D --> F[Resolve OS preference]
  E --> G{System mode?}
  G -- yes --> F
  G -- no --> H[Use explicit light or dark]
  F --> I[Set theme, mode, and native colorScheme]
  H --> I
  I --> J[Sync browser theme-color from hero token]
  J --> K[Hydrated menu restores saved mode directly]
```

`themeBootstrapScript` runs in `<head>` before the body. It writes
`data-theme="light|dark"`, `data-theme-mode="system|light|dark"`, and
`style.colorScheme` on `<html>`. CSS falls back to light if storage or
`matchMedia` is unavailable. Initial markup is consistent between server/client;
browser-only state is restored after hydration.

Both bootstrap and `syncBrowserThemeColor()` read the resolved
`--color-hero-bg`, update all `meta[name="theme-color"]` entries, and remove
media restrictions. Bootstrap retries at DOMContentLoaded if needed, after CSS
has become available. Browser chrome follows a manual choice as well as an OS
choice; static media-only metadata cannot override it. A cleanup-backed head
`MutationObserver` in `ThemeToggle` catches Next.js soft-navigation replacement
of theme-color tags. It filters theme-color nodes and `content`/`media` changes;
synchronization writes only differing attributes, avoiding an observer loop.

## Explicit selection and persistence

The **Color theme** button uses the combobox role and controls a listbox
with **System**, **Light** and **Dark**. Labels stay still. A check marks
the current choice while `aria-activedescendant` tracks the highlighted row.
Arrow keys, Home, End and initial letters move the highlight. Enter, Space
or a tap commit. Escape, outside presses and blur dismiss the list. Initial
letters also select directly when the list is closed.

A circular view transition starts at the theme icon only when the resolved
palette changes. Unsupported browsers and reduced motion apply it directly.

The storage key remains `umrfolio-theme`. A supported saved light/dark mode wins
over the OS on load, reload, and later OS changes. System mode resolves the OS at
load and listens for future `prefers-color-scheme` change events. Invalid or
missing values default to System.

The restore effect reads storage directly, updates the menu, and applies the
resolved palette. The OS-listener effect has no immediate apply: applying the
initial React `system` state before restoration would overwrite a saved manual
choice. Keep that ordering. Storage failure leaves the in-memory choice usable.
Changing the storage key requires a documented migration decision.

## CSS behavior

Light defaults to a neutral `#f6f6f2` canvas; dark uses neutral `#0c0c0c`.
Components consume role tokens rather than defining their own palettes.

- Header and hero use complete `--color-hero-*` families in both modes.
- The red contact band uses white type. Transparent fields sit on the
  `--color-bg-secondary` form. The email and social links use
  `--color-footer-bg`. Check the verification widget after a theme change.
- Dock uses complete `--color-dock-*` families, including inverse active states.
- Reading surfaces and expanded project details follow neutral theme roles.
- Main-red filled actions and range/approach panels remain `#c71616` with light
  ink in both themes. Text emphasis uses readable theme-specific red.
- Native controls and scrollbars inherit the resolved color-scheme.
- The portrait keeps its original colors. SVG lettering uses themed ink.
  Technology marks with only a black source may use a light backing.

No header, hero, footer, or dock is permanently charcoal in light mode.

## Adding or changing tokens

1. Define a semantic role in `:root` and its dark override when needed.
2. Use it in component CSS and inspect every adjacent text/border/focus pair.
3. Update `docs/brand-identity.md`, `docs/design-system.md`, root `DESIGN.md`, and
   `.impeccable/design.json` together when reusable design values change.
4. Review initial `themeColor` values in `layout.tsx` after ground changes;
   runtime synchronization must still resolve from `--color-hero-bg`.
5. Review favicon/social-image renderers after brand changes.
6. Run `npm run check` and the visual checks below.

Do not scatter literal palette values through components. A brand fill must
continue to support its light ink and visible focus after a color change.

## Contrast requirements

Maintain 4.5:1 for ordinary text and 3:1 for large text and meaningful graphical
boundaries. Check the light field border `#7b7b75` against white and the dark
border `#767676` against `#161616` after edits.

Also check muted labels, placeholders, the theme menu, active dock controls,
open/closed project controls, red panels, and focus. Passing one page-ground
ratio does not certify a component on a different surface.

## Manual theme test

### System preference

1. Remove `localStorage["umrfolio-theme"]` and reload under light OS emulation.
2. Confirm System is selected, light renders before paint, native color-scheme
   is light, and theme-color equals the resolved hero background.
3. Change OS preference to dark while open; confirm all major surfaces and
   browser chrome follow. Reload and check again.

### Manual choice

1. Choose Light explicitly under dark OS preference, then Dark under light OS.
2. Confirm menu value, root mode/theme, color-scheme, and theme-color agree.
3. Reload; saved explicit choice must win. Follow a Next.js link to a case study
   and back, confirming every theme-color tag still matches the manual palette.
   Change the OS while open and confirm it does not override the manual choice.
4. Return to System and confirm future OS changes work again.
5. Operate the menu by keyboard and inspect its focus indicator.

### Visual scope

Check desktop/mobile homepage art, intro, all project disclosures and touch links,
range selector, process ring and mobile timeline, background, footer fields, and idle/expanded dock.
Also inspect a private/sanitized and public case study, open source, and
acknowledgements. Check keyboard focus, skip link, anchors, media/captions,
manual-choice persistence, and bottom clearance.

### Reduced motion

Emulate `prefers-reduced-motion: reduce`. Scrolling becomes immediate; range fills show final states; durations collapse; sections remain
visible. Native disclosures still open/close and both U/N marks remain usable.

Finish with `npm run check`.

## Common theme failures

- **Flash before dark:** bootstrap moved below the body or failed before datasets.
- **Menu resets to System:** restore effect stopped reading storage directly.
- **Saved manual theme is overwritten:** OS listener immediately applied its
  initial state or subscribed outside System mode.
- **Native controls disagree:** `style.colorScheme` was not updated.
- **One surface stays dark/light:** missing semantic override or literal color.
- **Hydration mismatch:** initial markup depends on browser-only state.
- **Browser bar disagrees:** runtime theme-color sync is missing, ran before CSS
  without retry, or retained media attributes.
