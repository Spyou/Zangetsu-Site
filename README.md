# Zangetsu — Site

The website for **Zangetsu** — a free, open-source app for anime, movies, TV, manga and light novels at `https://zangetsu.online`.

React 19 + Vite + TypeScript + Tailwind CSS v4, with the live Supabase password-recovery and TV pairing flows preserved.

## Layout

| Path | Purpose |
| --- | --- |
| `site/` | Vite/React source (`index.html`, `src/`, `public/`, tests for screenshots) |
| `assets/raw-screenshots/` | Untouched raw screenshots for the non-destructive crop script |
| `scripts/sync-pages.mjs` | Mirrors `site/dist/` into the repo root for GitHub Pages |
| Root `index.html`, `assets/`, `fonts/`, `logos/`, `404.html`, `guide/`, `reset-password/` | Built site served directly by GitHub Pages from `main` |
| Root `open/`, `pair/`, `tv-connect/` | Preserved static deep-link, TV pairing and tracker OAuth pages |
| `tests/` | Node tests for the Supabase recovery flow and TV pairing pages |

This hybrid layout keeps the existing GitHub Pages configuration (`main`, source `/`) working with no repository settings changes. The Vite source lives in `site/` so its `index.html` never collides with the built root `index.html`.

## Commands

```bash
pnpm setup              # install Vite dependencies in site/
pnpm dev                # local Vite dev server
pnpm build              # build site/ and sync the output to the repo root
pnpm test               # run recovery + TV pairing tests
pnpm lint               # oxlint
pnpm screenshots:prep   # crop raw screenshots → processed .webp files
```

## Auth & live routes

- Supabase password recovery (`?token_hash=…&type=recovery` or `#access_token=…&type=recovery`, on `/` or `/reset-password`) selects Cloud or VPS by the token issuer or an explicit `auth=vps` selector, loads the SDK lazily, isolates the session, and fails closed on invalid/conflicting links. Public config and keys live in `site/src/config/auth.ts`; the flow lives in `site/src/lib/passwordReset.ts`.
- `/open/?s=…&u=…` opens titles in the Zangetsu app via the `zangetsu://` deep link.
- `/pair/?code=…` and `/tv-connect/` handle TV pairing and tracker OAuth, including the `?auth=vps` and `?auth=cloud` selectors.
- `/install/` redirects to `/guide/#start`.
- `CNAME`, `google80230723763420b3.html`, `llms.txt`, `robots.txt`, `sitemap.xml` and the root icons are preserved.

## Screenshots & repositories

Product visuals are real screenshot slots defined in `site/src/config/screenshots.ts`; missing slots show their expected filename rather than a fabricated UI. Drop raw captures in `site/assets/raw-screenshots/` and run `pnpm screenshots:prep`. Repository URLs in `site/src/config/repositories.ts` are `null` until verified, and are labelled “URL pending” on `/guide`.
