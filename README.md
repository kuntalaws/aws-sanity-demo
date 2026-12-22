# Anusha Web Solutions · Sanity + Astro

The Anusha Web Solutions marketing site: **Sanity** holds the content, **Astro** renders the design and motion.

## Quick start

```bash
npm install
npm run dev          # Astro → http://localhost:4321
npm run dev:studio   # Studio → http://localhost:3333
```

Project **`mjzddt34`**, dataset **`production`**. Sign in to Studio in the browser the first time.

Draft preview needs a Viewer token in `frontend/.env` as `SANITY_API_READ_TOKEN`, and a CORS origin for `http://localhost:4321` with credentials. Details are in [`AGENTS.md`](./AGENTS.md).

To load or refresh the site content:

```bash
cd studio
npx sanity exec scripts/seed-anusha.mjs --with-user-token
```

## Layout

| Path | Role |
|------|------|
| `frontend/` | Astro site, block components, GROQ queries, generated types |
| `studio/` | Sanity Studio and schemas |
| `AGENTS.md` | Handoff for people and coding agents |
