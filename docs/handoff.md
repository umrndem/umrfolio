# Maintainer handoff

**Last reviewed:** 8 December 2026

## What this site is

Muhammad Umar Nadeem’s evidence-backed personal portfolio. It presents seven
selected software/data projects through problems, systems, proof, and explicit
claim boundaries.

It is a Next.js App Router application maintained directly through the
repository. There is no CMS, database, admin panel, authentication, analytics,
or remote content service.

## Corrected visual redesign — 8 December 2026

- Corrects the first pass's reading of www.thealchemists.co: art-led hero with
  smaller approved h1, large portrait/introduction, compact native project
  disclosures, split red range panel, experience, open source, bordered approach
  grid with full-red hover panels, background, and large email contact close.
- Main red is `#c71616`; neutral canvases are `#f6f6f2` and `#0c0c0c`. Complete
  light/dark families include header, hero, footer, contact fields, and dock.
- Theme selection is a labeled native System/Light/Dark select. Saved manual
  choice wins over OS preference; System follows changes. Pre-paint initialization,
  hydrated selection, native color-scheme, and browser theme-color stay in sync.
- All seven projects retain their order, facts, groups, routes, and links inside
  keyboard-accessible native `<details>` rows. Copy and privacy filters are intact.
- New transparent red/chrome hero media is generated decoration, not a logo or
  project evidence. Source PNG, exact prompt, and provenance are tracked; see
  `docs/brand-artwork.md`. No reference assets were copied.
- Original U/N geometry, five-layer animation, 440ms travel/reveal and 300ms fades
  remain in header and smaller padded dock mark. The expanding bar's geometry
  and mobile reflow remain unchanged. Width expansion is intentional.
- `npm run check` passed on the corrected implementation. Production review
  covered homepage, all seven case studies, open source, and acknowledgements
  in two themes at desktop/mobile sizes (40 combinations), with no horizontal
  overflow or wrong-theme surfaces. Keyboard disclosure/focus, repeated and
  cross-route anchors (24px offset), footer/dock clearance, reduced motion, and
  idle/expanded dock fit at 1440/768/390/320px were verified. Final visual review
  found no material fixes. Manual/System selection, persistence, and opposite-OS
  priority passed; minimum checked text contrast was 4.81:1 and field boundaries
  were at least 3.53:1 in light / 3.75:1 in dark. Soft-navigation replacement of
  browser theme metadata is repaired by a guarded head MutationObserver, verified
  in both manual-theme directions and after reload without an observer loop.
  `npm run check` passed again after that fix. Documentation synchronization
  passed `npm run validate:docs` (40 Markdown files) and `git diff --check`.
- Work remains local on `codex/portfolio-reimagined`; no push or deployment is
  authorized. Existing résumé/source-of-truth and asset-guide edits remain
  outside this design-documentation change.

## Copy cleanup — 10 November 2026

- Rewrote homepage and project narratives in direct language; removed public
  claim disclaimers and publication-review promises.
- Case studies render `proof` as an overview. Required `limitation` notes remain
  available to maintainers and validation, but are not displayed. Collaborator
  credits, demo status, and a concise AI-assistance disclosure remain public.
- Simplified loading, error, and not-found messages and acknowledgement framing.

## Latest content update — 10 November 2026

- Added Dua Education immediately after Sentinel, with the approved live link
  `https://dua.ac.pk` and `/work/dua-ac` case study.
- Public copy covers repository-verified multilingual course, registration, and
  bookstore features. Source and private records remain excluded; contribution
  split and outcomes remain unresolved.

## What is complete

- Responsive homepage with introduction, selected work, technical range,
  experience, approach, education, and contact.
- Seven statically generated project case-study routes.
- Dedicated privacy-gated `/acknowledgements` route linked quietly from the
  shared footer base.
- Typed content split by editing responsibility, including optional project
  `deployment`, `integrations`, and `infrastructureNote` fields.
- Explicit featured/supporting/hidden and
  public/private-case-study/confidential project states.
- Conditional profile portrait, résumé link, project covers, and project
  galleries.
- Content validation for required fields, slugs, visibility rules, URLs, ranges,
  alt text, dimensions, referenced files, and mapped technology icon files.
- Main-red visual system with complete neutral light/dark palettes, native theme
  selection, saved manual priority, and pre-paint/browser-chrome synchronization.
- Restrained motion: IntersectionObserver-gated range fills, visible-by-default
  sections, and short hover feedback; original U/N motion is preserved.
- Global/project metadata, generated Open Graph image, favicon, Person JSON-LD,
  sitemap, and robots route.
- Linting, strict type checking, content-integrity tests, production build, and
  dependency audit workflow.
- Maintenance, privacy, troubleshooting, and release documentation.

## Where content lives

| Content | File |
|---|---|
| Profile, education, email, socials, portrait, résumé | `src/content/profile.ts` |
| Approved acknowledgement copy, privacy states, order | `src/content/acknowledgements.ts` |
| Navigation and homepage section IDs | `src/content/navigation.ts` |
| Homepage introduction, experience, approach, foundation, footer / contact form copy | `src/content/home.ts` |
| Project list, order, case studies, periods, publication status, technologies, deployment, integrations, media | `src/content/projects.ts` |
| Technology logo map | `src/content/technology-icons.ts` |
| Global titles, descriptions, availability | `src/content/site-settings.ts` |
| Shared content types | `src/content/types.ts` |
| Content/publication validation | `src/content/validation.ts` |

`portfolio-source-of-truth.md` remains the canonical human-provided factual
profile. Content files are the current public rendering model, not permission to
expand claims.

## Where styles live

All semantic tokens, layouts, component styles, responsive rules, focus, and
motion are in:

```text
src/app/globals.css
```

Light tokens use `:root`; dark values override the same roles under
`:root[data-theme="dark"]`.

Read `docs/design-system.md`, `docs/brand-identity.md`, and
`docs/theme-maintenance.md` before changing visuals.

## Where the project listing is controlled

`allProjects` in `src/content/projects.ts` controls:

- homepage order;
- featured/supporting treatment;
- visibility/publication;
- card copy;
- next-project sequence.

The filtered `projects` export excludes hidden/confidential entries. Homepage,
routes, sitemap, and next-project navigation must use that filtered export.

Keep the intended lead project first in `allProjects` for narrative priority.
All project rows use neutral surfaces and native details/summary disclosure.
Adding or reordering projects does not require assigning colors or recalculating
a surface scale. Expanded panels retain the existing facts and links.

## Where case studies live

Case-study content is the `sections` array inside each project entry.

The shared renderer is:

```text
src/app/work/[slug]/page.tsx
```

Adding a published project object automatically adds `/work/<slug>` through
`generateStaticParams()`.

## How themes work

`src/systems/theme.ts` contains the storage key and pre-paint bootstrap.
`src/components/ThemeToggle.tsx` controls manual selection. `layout.tsx` injects
the bootstrap in `<head>`, and `globals.css` supplies both palettes.

The native select exposes System, Light, and Dark. System follows the OS at load
and while open; an explicit saved choice wins over later OS changes and reloads.
The resolved hero background also updates browser theme-color metadata.

## How deployment works

The site is live on Cloudflare Workers at `https://umrndem.com` (Worker name
`umrfolio`; `umrfolio.umrndem.workers.dev` remains a secondary URL) via the
OpenNext adapter (`wrangler.jsonc`, `open-next.config.ts`, `public/_headers`).
Workers Builds deploys every push to `main` using
`npx opennextjs-cloudflare build` + `npx wrangler deploy` (build command set in
the Cloudflare dashboard). The build contract is:

```bash
npm install
npm run check
npm run preview   # Worker bundle served locally in workerd
npm run deploy    # only with explicit user authorization
```

The canonical origin is the default inside `getSiteUrl()`
(`src/content/site-settings.ts`); `NEXT_PUBLIC_SITE_URL` overrides it when a
different origin is needed for audits. Read `docs/deployment.md` for rollback
and domain procedures.

Do not push or deploy without user permission — pushes to `main` deploy to
production automatically.

## What remains unfinished

Content/approval:

- approved real profile photograph;
- approved final résumé PDF;
- approved sanitized ETS/Sentinel media;
- final lead choice between ETS Website and Sentinel;
- academic year/semester conflict;
- contribution split confirmation for collaborative work;
- safe Snakinesis demo media;
- whether Sentinel and DataPulse deployments remain live / which URLs may publish;

Product/craft:

- review final portrait crop when supplied;
- evaluate route-level social images only after approved media exists;
- validate final voice/project emphasis with Umar;
- reassess whether the technical range reads as an axis rather than a skill
  score.

## Known technical debt and deliberate limits

- Automated tests cover content/asset integrity and documentation paths only;
  there is no unit, integration, visual-regression, or end-to-end suite.
- `next/font/google` may require network access on an uncached production build.
- No redirect map exists for changed project slugs.
- Project sections support a title plus one body paragraph; richer blocks should
  be added only when real case-study content needs them.
- Unused public assets require manual review; validation catches missing
  referenced assets but does not guess whether an unreferenced file is safe to
  delete.

These are not reasons to introduce a CMS or large framework.

## Important privacy constraints

- ETS Website and Sentinel are private professional work.
- Sentinel includes HSEQ/medical workflow concepts and requires the strictest
  sanitization.
- Never expose private source, credentials, internal URLs, employee/company/
  customer/medical records, realistic internal sample data, or security-sensitive
  detail.
- Everything under `public/` is anonymously reachable after deployment.
- Matootoo relationship content, private media, archive/corpus, and analysis are
  excluded.
- Acknowledgements must follow `docs/acknowledgements.md`; do not infer names,
  relationships, or wording from private material or repository history.
- Never invent metrics, outcomes, roles, contribution splits, or production
  claims.
- New professional assets/content require Umar’s explicit approval.

Use `docs/privacy-and-publication.md` as the mandatory publication gate.

## First five files to read

1. `README.md` — commands and navigation.
2. `portfolio-source-of-truth.md` — canonical human facts and boundaries.
3. `docs/privacy-and-publication.md` — mandatory publication rules.
4. `docs/architecture.md` — how content reaches routes/assets/metadata.
5. `docs/content-management.md` — normal update procedures.

Then use `docs/file-map.md` and the task map in `AGENTS.md`.

## First takeover commands

```bash
git status --short
git log -5 --oneline
npm install
npm run check
npm audit --omit=dev
```

Start the local site with `npm run dev`, then inspect the homepage and one
public/private-sanitized project route in both themes.

## Documentation index

- Architecture: `docs/architecture.md`
- File map: `docs/file-map.md`
- Content updates: `docs/content-management.md`
- Project model: `docs/project-content-guide.md`
- Assets: `docs/assets-guide.md`
- Design: `docs/design-system.md`
- Brand identity: `docs/brand-identity.md`
- Decorative artwork provenance: `docs/brand-artwork.md`
- Theme: `docs/theme-maintenance.md`
- SEO/metadata: `docs/seo-and-metadata.md`
- Development workflow: `docs/development-workflow.md`
- Deployment: `docs/deployment.md`
- Privacy: `docs/privacy-and-publication.md`
- Acknowledgements: `docs/acknowledgements.md`
- Troubleshooting: `docs/troubleshooting.md`
- Decisions: `docs/decisions.md`
- Checklists: `docs/checklists/`

Historical discovery/evidence documents remain useful inputs, but they do not
override the source of truth or this live implementation map.

## Open source showcase

The homepage Open source section follows Selected Work and Experience and features
the first three entries from `/open-source`, a static showcase of merged public
upstream pull requests. Edit the ranked list, required summaries, and verification date in
`src/content/open-source.ts`. Each repository, PR number, scope, and status is
repository-verified from the public GitHub record. Rank by technical scope
and upstream acceptance. Exclude unmerged PRs, contributor-list additions,
other administrative entries, and coursework.
Recheck GitHub status when updating the list.
