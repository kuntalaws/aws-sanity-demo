# AGENTS.md — Anusha Web Solutions

Hand-off for people and agents working on this repo. Read it before changing schemas, queries, or page sections.

## Purpose

Public site for **Anusha Web Solutions**: the design and motion of [anushaweb.com/awsnew](https://anushaweb.com/awsnew/), rebuilt as new Astro components with content edited in **Sanity**.

- Sanity project: **`mjzddt34`** / dataset **`production`**
- Do not paste the old site’s HTML or stylesheet. Match the look and the motion with the components in this repo.

## Stack

| Layer | Tech | Location |
|-------|------|----------|
| Public site | Astro (SSR; Node locally, Cloudflare Workers on deploy) | `frontend/` |
| CMS | Sanity Studio + Presentation | `studio/` |
| Schemas | | `studio/schemaTypes/` |
| GROQ (`defineQuery`) | | `frontend/src/sanity/lib/queries.ts` |
| Generated types | `sanity typegen` | `frontend/src/sanity/sanity.types.ts` |

Content is a **typed block array**. Layout lives in Astro. Editors compose pages from the block types we define.

Two rules shape everything else:

- **There is no seed fallback on the site.** `loadQuery()` renders what Sanity holds. A missing page is a **404**. Missing Site Settings **throws** and names the fix. The seed script is a one-time publisher, not a runtime default.
- **Types are generated, not written.** `frontend/src/components/blocks/types.ts` derives block shapes from the generated query result. Never hand-write a type that mirrors a schema, and never edit `sanity.types.ts`.

## Quick start

```bash
npm install
npm run dev          # http://localhost:4321
npm run dev:studio   # http://localhost:3333
npm run typegen      # after a schema or query change
npm run check
```

Run `npm run typegen` after editing `studio/schemaTypes/` or `frontend/src/sanity/lib/queries.ts`, then `npm run check`.

Env (do not commit secrets):

- `studio/.env` → `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET`, `SANITY_STUDIO_PREVIEW_URL`
- `frontend/.env` → `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET`, `PUBLIC_SANITY_STUDIO_URL`
- `frontend/.env` → **`SANITY_API_READ_TOKEN`** (Viewer token, draft preview only)

**Refresh content** (needs a Studio login, not the read token):

```bash
cd studio
npx sanity exec scripts/seed-anusha.mjs --with-user-token
```

The script uploads images, then publishes projects, three shared sections, five pages, and Site Settings. It is safe to run again.

**Draft preview**

1. Viewer token in `frontend/.env` as `SANITY_API_READ_TOKEN`.
2. CORS origin `http://localhost:4321` with credentials allowed.
3. Run the site and Studio. Open **Presentation**.

## Content model

### Documents

| Type | Role |
|------|------|
| `siteSettings` | Singleton. Front-page reference, logo, phones, email, menus, footer, newsletter label |
| `page` | Title, slug, SEO fields, `pageBuilder[]`. Home is an ordinary page |
| `section` | Shared run of blocks, referenced by pages |
| `project` | One portfolio website. Edited once, shown wherever it is referenced |

### Routing

The front page is the `page` that `siteSettings.homePage` references.

| URL | Route |
|-----|--------|
| `/` | the referenced front page |
| `/:slug` | that page. The front page’s own slug **301s to `/`** |
| anything else | **404** |

`siteSettings` cannot be deleted, duplicated, or unpublished.

### Blocks

Registered in `studio/schemaTypes/blocks/allBlocks.ts` and rendered by `PageBlock.astro`:

`heroBlock`, `pageBannerBlock`, `serviceCardsBlock`, `aiBlock`, `storyBlock`, `engagementBlock`, `processBlock`, `portfolioBlock`, `skillsBlock`, `testimonialsBlock`, `ctaBlock`, `featureGridBlock`, `expertiseBlock`, `serviceRowsBlock`, `faqBlock`, `contactBlock`, plus `sharedSection`.

A shared section cannot hold a hero or a page banner, and cannot nest another shared section.

Icons are a **name** chosen in Studio (`studio/schemaTypes/fields.ts`). The site draws its own SVG in `Icon.astro`. Adding an icon means a new name in both places.

`portfolioBlock` either lists project references or sets **Show every project**. The archive layout adds filters from each project’s categories and an optional spotlight.

### Motion

`frontend/src/scripts/site.ts` runs the behaviour: sticky header, mobile menu, hero and testimonial sliders, scroll reveal, expertise tabs, FAQ, portfolio filters, contact mailto, newsletter note, back to top. It respects `prefers-reduced-motion`. Do not add a slider or animation library to copy the old site.

## Frontend rules

1. No runtime fallbacks or hard-coded page copy. If a page is blank, the content is missing in Studio.
2. Every query goes through `defineQuery` in `queries.ts`.
3. Editorial images are Sanity uploads. `frontend/public/` is only the favicon.
4. A new block needs the schema, a `PageBlock` case, a component, and the query projection when it has an image or a reference — then `npm run typegen`.
5. Don’t publish to production unless the user asks. The seed script is the exception they run on purpose.

## Commands

```bash
npm run dev
npm run dev:studio
npm run typegen
npm run check
npm run build
```

## 36Creative isolated tools

This workspace is `d:\aws\new`. Git, GitHub CLI, and Cloudflare stay isolated from personal/global accounts.

- Always use `& d:\aws\new\_tools\gh.ps1 ...` and `& d:\aws\new\_tools\wrangler.ps1 ...` inside this workspace.
- Never use global `gh`, global `wrangler`, or `npx wrangler` here.
- Prefer HTTPS GitHub remotes (`https://github.com/36creative/<repo>.git`). `%USERPROFILE%\.gitconfig-36creative` authenticates them through `gh.ps1`.
- Before deploying or pushing, verify identity: `& d:\aws\new\_tools\gh.ps1 auth status` and `& d:\aws\new\_tools\wrangler.ps1 whoami` must show the 36Creative account.
- Never deploy, delete, or change DNS without an explicit go-ahead.
- Never print tokens or the contents of `d:\aws\new\_tools\.config`.
