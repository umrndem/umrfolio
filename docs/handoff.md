# Maintainer handoff

**Last reviewed:** 27 December 2026

## What this site is

Muhammad Umar Nadeem’s evidence-backed personal portfolio. It presents eight
selected software/data projects through problems, systems, proof, and explicit
claim boundaries.

It is a Next.js App Router application maintained directly through the
repository. There is no CMS, database, admin panel, authentication, analytics,
or remote content service.

## Selected work — 27 December 2026

- Check direct navigation with JavaScript disabled. The homepage, all case
  studies, Open source and Acknowledgements must display immediately.
  Verify direct email and both directions of the More projects disclosure.
  See [decision 018](decisions.md).
- The homepage shows five projects first. More projects reveals RideFlow,
  DataPulse and Financial Tick Data Pipeline. All eight remain in the
  technical range, case study navigation and sitemap.
- Check the disclosure with a keyboard and touch. Collapsing it should
  leave the desktop preview on a visible project.

## XM6 Bar — 27 December 2026

- XM6 Bar follows Dua Education and leads the projects with public source.
  Verify the headphones in the work list, the preview and the case study.
- The optional `demoUrl` links to an external walkthrough from public case
  studies. XM6 Bar links to its GitHub demo. Keep the Sony photos there.

## Portfolio interaction updates — December 2026

- The opening uses Saira’s width axis. Verify the one-time wave, touch
  gestures and fold into the U/N mark after font changes.
- The project matrix highlights exact topic matches. How I build has a
  sticky diagram with full-width steps on phones and a two-column layout
  on desktop. Verify both scrolling directions and all three anchor links.
  Short screens use a connected list.
- The contact band uses a theme-aware form. Test the Copy button, manual
  email fallback and narrow verification widget alongside field validation.
- See [design system](design-system.md) and [decision 017](decisions.md).

## Responsive portfolio — 14 December 2026

- The full name folds into the original U/N mark. Desktop and touch use
  separate gestures, with native scrolling, zoom and reduced motion.
- U/N, Work, Approach, About and Contact follow the reading order. The
  active home tile and the red line use the same section boundaries.
  Other pages have a continuous line and a neutral global dock.
- The wide grid preserves card widths by distributing space. The open-source
  fill starts at the pointer or focused icon. The smaller footer email sits
  next to the social links. Form validation shares the server field rules.
- The seven project drawings are local SVGs. Pointer layouts keep disclosures.
  On touch layouts up to 1100px one tap opens each case study.
- See `docs/design-system.md`, `docs/brand-artwork.md` and decision 016.
  Use `npm run check` and the post-deployment checks in `docs/deployment.md`.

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
- Eight statically generated project case-study routes.
- Dedicated privacy-gated `/acknowledgements` route linked quietly from the
  shared footer base.
- Typed content split by editing responsibility, including optional project
  `deployment`, `integrations`, and `infrastructureNote` fields.
- Explicit featured/supporting/additional/hidden and
  public/private-case-study/confidential project states.
- Conditional profile portrait, résumé link, project covers, and project
  galleries.
- Content validation for required fields, slugs, visibility rules, URLs, ranges,
  alt text, dimensions, referenced files, and mapped technology icon files.
- Main-red visual system with complete neutral light/dark palettes, keyboard-accessible theme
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
The rows use neutral surfaces and slug-specific illustrations.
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

The theme menu exposes System, Light, and Dark. System follows the OS at load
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

- approved final résumé PDF;
- approved sanitized ETS/Sentinel media;
- final lead choice between ETS Website and Sentinel;
- academic year/semester conflict;
- contribution split confirmation for collaborative work;
- safe Snakinesis demo media;
- whether Sentinel and DataPulse deployments remain live / which URLs may publish;

Product/craft:

- evaluate route-level social images only after approved media exists;
- validate final voice/project emphasis with Umar;
- reassess whether the technical range reads as an axis rather than a skill
  score.

## Known technical debt and deliberate limits

- Automated checks cover content, assets, documentation and public builds.
  Browser tests are run separately.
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
