# Privacy and publication rules

This is a mandatory checklist, not optional background reading. Apply it before
adding any project, image, downloadable document, external link, metadata, or
professional claim.

## Authority order

1. Explicit current approval from Umar.
2. `portfolio-source-of-truth.md`.
3. `docs/content-boundaries.md`.
4. Relevant repository evidence and `research/project-notes/`.
5. Existing public portfolio copy.

Existing publication is not proof that a claim should be expanded. When sources
conflict, preserve the narrower claim and ask.

## Safe to publish now

Subject to accurate context:

- Muhammad Umar Nadeem / Umar and he/him;
- Islamabad, Pakistan;
- BS Data Science at FAST NUCES Islamabad;
- expected graduation June 2028;
- verified CGPA 3.42/4.00 as secondary evidence;
- approved public email and social-profile URLs;
- evidence-backed public project descriptions and repository links;
- selected high-level technical foundations;
- transparent AI-assisted working-practice language;
- approved sanitized descriptions of ETS Website and Sentinel.

“Safe” does not mean every item must be prominent.

## Must be qualified

- Data Science is the degree and growth direction, not proof of production ML
  expertise.
- C++ strength should be tied to concrete systems/coursework evidence.
- AI-assisted implementation ownership means problem framing, architecture,
  constraints, testing, review, and decisions—not automatic manual authorship.
- Professional outcomes remain qualitative unless independently verified.
- Private professional projects are under development and partially deployed;
  do not imply broad production usage.
- Collaborative work must not imply sole authorship while contribution splits are
  unresolved.

## Hold until confirmed or approved

- academic year/semester;
- exact contribution splits for collaborative projects;
- final lead project between ETS Website and Sentinel;
- résumé content/file;
- profile photograph;
- phone placement on the primary site;
- new ETS/Sentinel screenshots, diagrams, detailed workflows, or outcomes;
- whether project managed-platform deployments remain live, and which project
  deployment URLs may be published;
- business outcomes from deployed systems.

## Never publish

- credentials, access tokens, cookies, `.env` values, private keys, connection
  strings, Turnstile secrets, R2 credentials, bucket identifiers, service tokens,
  or secret questions;
- private source code or copied internal documentation;
- internal repository, branch, issue, ticket, deployment, storage, database, or
  service identifiers;
- internal URLs, IP addresses, hostnames, admin paths, or private endpoints;
- employee, applicant, candidate, customer, vendor, or patient records;
- names, emails, phone numbers, addresses, IDs, dates of birth, medical details,
  audit histories, or operational notes belonging to other people;
- confidential company policies, forms, reports, process detail, or security
  controls;
- production database exports, logs, analytics events, or realistic internal
  sample data;
- Matootoo relationship content, WhatsApp corpus, private media, archive data, or
  personal analysis;
- salary or private financial information;
- invented metrics, users, percentages, testimonials, awards, business impact,
  performance, scale, or expertise.

## ETS Website rules

ETS Website is private professional work. Public treatment may include only:

- the approved project/employer name and internship context;
- approved high-level technology choices;
- safe architecture/content-model concepts;
- Umar’s supportable responsibility wording;
- sanitized, approved visuals with no operational content;
- explicit evidence and limitation boundaries.

Do not expose:

- CMS records or unpublished content;
- private forms/submissions;
- staff/customer/candidate information;
- admin surfaces containing real data;
- private source or storage configuration;
- internal routes/domains;
- unapproved business outcomes.

## Sentinel rules

Sentinel includes HSEQ and medical-record workflows and requires the strictest
boundary.

Public treatment may discuss, at a safe conceptual level:

- domain boundaries;
- role-scoped workflow concepts;
- transactional state/audit concepts;
- privacy-conscious media delivery as a general design concern;
- known test/evidence limits.

Never show or reconstruct:

- employee identity or organizational records;
- incidents, reports, medical records, attachments, diagnoses, treatments, or
  personnel relationships;
- real role/permission assignments;
- audit logs or timestamps tied to people;
- security-sensitive routes, code, configurations, or authorization detail;
- realistic sample data that could be mistaken for a real person/incident.

Prefer an abstract labelled flow diagram over a screenshot. Every new Sentinel
artifact requires explicit publication approval.

## Employee and company data

Do not use blur alone as sanitization. Blurred content may be recoverable and
layout/context can still identify a person or organization.

For an approved screenshot:

1. Work from an approved public-safe environment or synthetic blank state.
2. Remove/crop sensitive regions rather than merely covering them.
3. Replace identifiers with unmistakably generic labels only when approval allows
   a synthetic reconstruction.
4. Check browser chrome, filenames, tabs, URLs, tooltips, hover states, hidden
   panels, and image metadata.
5. Export a flattened derivative.
6. Obtain final approval on the exported file.

Do not create realistic fake employee or medical records.

## Source-code restrictions

- Public repositories may be linked through `repositoryUrl`.
- Private repository URLs must not be added.
- Do not copy a private code sample into a case study.
- Do not publish directory names, schema details, comments, or screenshots from
  private source merely because credentials are absent.
- General architectural summaries must stay within approved evidence.

Keep project records and their review notes on the server. Pass rendered
children or the minimum approved fields to interactive components. Importing
the entire project module into client code can expose hidden text even when it
never appears on screen. A type-only import is safe.

After a production build, `npm run validate:public-build` searches browser
assets and prerendered responses for full `limitation` strings. It also checks
the generated project pages against the filtered list. This catches accidental
serialization of notes. Review partial quotes, media and other sensitive
material separately.

## Screenshot and media sanitization

Before placing a file in `public/`:

- confirm ownership/licensing and publication approval;
- remove all private text/data;
- inspect edges, background windows, notifications, browser UI, and metadata;
- use a descriptive public-safe filename;
- write alt/caption text that does not reintroduce removed details;
- confirm no confidential project exists elsewhere in the image;
- review at 100% zoom;
- have Umar approve professional material.

Everything under `public/` is reachable without authentication.

## Internal URLs and credentials

Search changed text/assets for:

- `http://`, `https://`, IP-like strings, internal domains;
- `token`, `secret`, `password`, `api_key`, `Authorization`;
- database/storage/provider names and IDs;
- `.env` or command output.

External public URLs must be deliberate and HTTPS. Internal URLs must never be
“hidden” with CSS or omitted from navigation while remaining in HTML/assets.

## Personal and private projects

The Matootoo project is excluded by default. Its relationship meaning, private
media, WhatsApp content, analysis, source corpus, and archive are not portfolio
material.

Do not use technical impressiveness to override personal privacy. Any future
public treatment would require a separate explicit decision about whether the
project should appear at all and which narrow implementation facts are safe.

## Personal acknowledgements

Acknowledgements are public identity content, not harmless decorative copy.
Before publishing or expanding an entry:

- require explicit current approval for the public display name and wording;
- use relationship-only or indirect wording when a name is not approved;
- do not infer acknowledgements from private notes, messages, contacts,
  repository history, or project collaboration;
- do not add workplaces, schools, profiles, photographs, contact details, or
  private history unless separately approved;
- keep personal support distinct from professional authorship and contribution;
- treat praise to Allah as the page foundation, not a person entry;
- do not use acknowledgement metadata or social previews to expose names beyond
  the visible approved page.

The active approval record and privacy-state meanings live in
`docs/acknowledgements.md`. When approval is ambiguous, choose the more private
display or omit the entry.

## Résumé and profile media

- The résumé must be explicitly approved before entering `public/documents/`.
- Review PDF metadata, phone/address, dates, claims, and links.
- The profile photo must be explicitly approved for public use.
- Strip EXIF/GPS metadata and verify crop/context.
- Replaced public files should be removed to prevent stale access.

## Analytics

No analytics is installed. Before adding analytics:

- obtain user approval;
- define the concrete question it answers;
- prefer minimal, privacy-preserving collection;
- document provider, cookies/storage, retention, and public notice requirements;
- never capture form contents, email addresses, project downloads tied to
  identity, or private preview activity unnecessarily;
- add environment variables without exposing secret values.

Do not add analytics as a default “best practice.”

## AI assistance and collaboration

Public copy may say implementation was AI-assisted and human-directed. It must
not fabricate authorship or hide collaborators.

For collaboration:

- use names only when already public/approved;
- state unresolved contribution division;
- describe Umar’s supported responsibilities;
- avoid percentages without explicit agreement/evidence.

## Mandatory pre-publication checklist

- [ ] Every factual claim has a source or explicit user approval.
- [ ] Unknowns remain qualified or omitted.
- [ ] ETS/Sentinel additions have explicit approval.
- [ ] No private source or internal documentation is included.
- [ ] No employee/company/customer/medical/operational data is included.
- [ ] No credentials, internal URLs, IDs, or environment values are included.
- [ ] Every public asset was sanitized, flattened, metadata-checked, and approved.
- [ ] Alt text and captions are independently privacy-safe.
- [ ] Confidential projects are hidden and absent from routes/sitemap.
- [ ] External links are intentional and public.
- [ ] Résumé/profile media is approved.
- [ ] Diff includes no unrelated or generated private material.
- [ ] `npm run validate:content` and `npm run check` pass.
- [ ] Umar has approved new professional publication material.

If any item is uncertain, do not publish.
