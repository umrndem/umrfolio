# Application architecture

## Purpose and boundaries

This is a small repository-managed portfolio, not a content platform. Typed
TypeScript modules hold editable content, React components render it, and the
Next.js App Router generates the homepage and project pages. There is no runtime
database, CMS, authentication layer, or content API.

The main boundary is:

```text
human-approved facts and evidence
        ↓
src/content/ typed modules
        ↓
content validation
        ↓
server-rendered routes and reusable components
        ↓
static production output
```

Presentation components should not become competing sources for contact details,
project metadata, navigation, or frequently edited homepage copy.

## Directory structure

```text
.
├── src/
│   ├── app/
│   │   ├── layout.tsx              global shell and metadata
│   │   ├── page.tsx                homepage composition
│   │   ├── acknowledgements/       dedicated acknowledgement route
│   │   ├── open-source/           ranked upstream PR showcase
│   │   ├── work/[slug]/page.tsx    generated case-study route
│   │   ├── globals.css             tokens and all visual styling
│   │   ├── opengraph-image.tsx     generated social preview
│   │   ├── sitemap.ts              generated public route index
│   │   └── robots.ts               crawler policy
│   ├── components/                 reusable rendering units
│   ├── content/                    editable public content and schemas
│   ├── lib/                        framework-independent helpers
│   └── systems/                    cross-page browser behavior
├── scripts/                        repository maintenance commands
├── public/                         publication-safe static assets
├── docs/                           maintenance and evidence documentation
├── research/                       historical discovery evidence
└── portfolio-source-of-truth.md    canonical human-provided profile
```

## Route hierarchy

```text
RootLayout
├── SiteHeader                    static identity masthead
├── PrimaryNav                    global floating bottom dock
├── /                              homepage
│   ├── decorative-art hero
│   ├── portrait / personal introduction / current work
│   ├── selected projects          native details/summary rows
│   ├── technical range            split solid-red panel + axis
│   ├── experience
│   ├── open source
│   ├── approach                   bordered two-column grid
│   ├── background
│   └── SiteFooter                 large email + contact form + socials
├── /acknowledgements              approved public thanks
├── /open-source                   ranked upstream pull requests
│   ├── editorial introduction and praise
│   ├── privacy-safe acknowledgement entries
│   ├── restrained return link
│   └── SiteFooter
├── /work/[slug]                   one route per published project
│   ├── case-study hero
│   ├── project overview
│   ├── optional gallery
│   ├── narrative sections
│   ├── technical notes
│   ├── next-project link
│   └── SiteFooter
├── /api/contact                   stub contact endpoint (validate; mail later)
├── /opengraph-image               generated social image
├── /icon.svg                      App Router favicon
├── /sitemap.xml                   generated from published projects
├── /robots.txt                    generated crawler policy
└── framework status routes        loading, error, not-found
```

`generateStaticParams()` in `src/app/work/[slug]/page.tsx` reads the filtered
`projects` export. A project with `display: "hidden"` or
`visibility: "confidential"` is absent from the homepage, static parameters,
sitemap, and public next-project sequence.

The contact form is the only App Router API surface. It validates submissions and
currently returns stub success; it is not a content API or CMS.

## Layout hierarchy

`src/app/layout.tsx` owns:

- document language;
- self-hosted Space Grotesk display, Manrope body, and JetBrains Mono utility
  `next/font` variables;
- global metadata and canonical homepage URL;
- the pre-paint theme bootstrap;
- skip navigation;
- the static identity masthead and shared floating bottom navigation;
- soft-navigation scroll reset via `ScrollToTop`;
- address-bar cleanup of `utm_*`/click-id tracking parameters via
  `CleanTrackingParams` (link-in-bio and ad platforms append them to inbound
  links);
- global CSS.

Individual routes own their `<main>` content and footer. Project routes generate
their own title, description, canonical URL, and Open Graph values from the
project model.

## Content flow

```mermaid
flowchart LR
  S[portfolio-source-of-truth.md] --> C[src/content]
  E[Evidence and privacy docs] --> C
  C --> V[scripts/validate-content.ts]
  C --> H[Homepage]
  C --> P[Project cards]
  C --> W[Case-study routes]
  C --> M[Metadata / sitemap]
  A[public assets] --> V
  A --> H
  A --> P
  A --> W
```

The editable modules have distinct responsibilities:

- `profile.ts` — identity, education, contact, socials, portrait, résumé.
- `acknowledgements.ts` — approved public acknowledgement copy, privacy states,
  order, and closing/return labels.
- `navigation.ts` — labels and canonical homepage anchor IDs.
- `home.ts` — homepage narrative and experience copy.
- `projects.ts` — project order, visibility, proof, limitations, technologies,
  media, and case-study sections.
- `site-settings.ts` — global title, descriptions, availability, and site URL.
- `types.ts` — shared content contracts.
- `validation.ts` — runtime integrity and publication-safety rules.

This separation avoids duplicate sources without splitting every sentence into a
separate file.

## Component categories

### Site shell

- `SiteHeader` renders the static mark, public identity/location, and theme
  control.
- `PrimaryNav` renders the floating bottom dock once across all routes, using
  the content-owned links and a scroll-aware current homepage section. All four
  labels remain visible on mobile. Anchor clicks retain repeat-scroll behavior.
- `SiteFooter` renders the contact action, social links, optional résumé, and
  quiet `/acknowledgements` utility link.
- `ThemeToggle` and `LogoMark` are the small interactive client components in
  the site shell.

### Content display

- `ProjectCard` renders each project as a native `<details>`/`<summary>` row.
  The collapsed summary contains eyebrow, title, and state icon; opening exposes
  the existing evidence summary, metadata, optional media, range, stack groups,
  and live/case-study links. No extra disclosure state library is required.
- `RangeLine` maps a project onto the systems-programming-to-people axis, names and marks
  only the exact areas supported by project evidence, joins adjacent selected
  areas without crossing unsupported gaps, and uses the same behavior for the
  full overview axis.
- `Reveal` retains shared section wrappers; their content is visible by default.
  Range fills remain scroll-gated; the portrait is static in this revision.
- `SectionHeading` enforces homepage section hierarchy.
- `ProfilePortrait` renders an approved profile image or the current placeholder.
- `ContentImage` renders validated cover/gallery media and optional captions.
- `StructuredData` safely serializes JSON-LD into the homepage.

Components receive content or import a single appropriate content source. They do
not define project facts.

## Theme flow

```text
system preference or saved localStorage value
        ↓
inline bootstrap in <head>
        ↓
data-theme="light|dark" on <html>
        ↓
semantic CSS custom properties in globals.css
        ↓
all components
```

`src/systems/theme.ts` defines the storage key and the pre-paint script.
`ThemeToggle` exposes a labeled native System/Light/Dark select. It restores
storage directly, applies the root mode/theme and native `color-scheme`, persists
changes, and listens for OS changes only in System mode. A saved manual mode
wins. Bootstrap and hydrated control synchronize browser theme-color from the
resolved `--color-hero-bg`, removing media restrictions. Complete header, hero,
footer, field, and dock token families follow the selected theme. CSS provides
the light fallback if JavaScript or storage is unavailable. A cleanup-backed
head MutationObserver filters theme-color metadata changes during Next.js soft
navigation; guarded attribute writes restore the resolved canvas without loops.

The outlined logo expands on hover or keyboard focus through CSS, without a
persisted expanded state.

See `docs/theme-maintenance.md` before changing this flow.

## Asset flow

1. A maintainer places an approved asset in the appropriate `public/` directory.
2. Its root-relative path, intrinsic dimensions, and alt text are added to
   `profile.ts` or `projects.ts`.
3. `npm run validate:content` verifies path shape, required alt text, dimensions,
   and file existence.
4. `next/image` renders profile and project images.
5. The production build optimizes referenced images.

Decorative hero media is a presentation asset rather than profile/project
evidence: `page.tsx` renders `public/images/identity/red-ribbon.webp` with empty
alt text in an `aria-hidden` container. Its source PNG and exact-prompt provenance
live under `.impeccable/assets/`; the public WebP has a prompt sidecar. See
`docs/brand-artwork.md`. This exception does not add generated project facts or
change private-media publication rules.

The generated favicon and default Open Graph image use App Router files under
`src/app/`; they are not public-directory assets.

## Metadata flow

`site-settings.ts` supplies global title and descriptions. `layout.tsx` builds
global Metadata, project and acknowledgement routes declare route-specific
metadata, and `opengraph-image.tsx` renders the shared social image. `sitemap.ts`
includes the homepage, acknowledgements, open source showcase, and published
project routes.
`robots.ts` points crawlers to that sitemap.

`getSiteUrl()` in `src/content/site-settings.ts` supplies the production
origin: `https://umrndem.com` by default, overridable with
`NEXT_PUBLIC_SITE_URL`.

## Validation and failure behavior

`npm run validate:content` executes the same typed modules used by the site. It
rejects:

- duplicate or malformed project slugs;
- invalid publication/visibility combinations;
- invalid technical ranges;
- empty required project fields or case-study sections;
- duplicate technologies or section titles;
- invalid social/repository URLs;
- malformed profile, résumé, and image paths;
- missing alt text or intrinsic dimensions;
- missing referenced files;
- navigation targets outside the declared homepage sections;
- invalid production origins.

`npm run check` adds linting, static type checking, and a production build.

## Deliberately hardcoded presentation copy

Unique status-page text, case-study interface labels such as “Context” and
“Technical notes,” the range accessibility sentence, and theme-control labels
remain in their presentation files. They are tightly coupled to one component
and are unlikely to be normal content updates. Moving them would add indirection
without removing a meaningful duplicate source.
