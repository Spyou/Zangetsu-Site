# zangetsu.online

The marketing and download site for **Zangetsu** — a free, open-source app for anime, movies, TV, manga and light novels.

Built with **React 19 + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + React Router**.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page: hero, ecosystem marquee, 4-surface showcase, modes, features bento, downloads, changelog, community, FAQ + disclaimer |
| `/guide` | User & setup guide: quick start, downloads, repositories & sources, Android TV, troubleshooting, features & tips |
| `/install` | Legacy alias — redirects to `/guide` |
| `/reset-password` | Supabase password recovery (Cloud + VPS), also rendered for recovery links at `/` |
| `*` | Friendly 404 |

## Getting started

```bash
pnpm install
pnpm dev       # local dev server
pnpm build     # tsc -b && vite build
pnpm preview   # serve the production build
pnpm lint      # oxlint
pnpm screenshots:prep   # crop raw screenshots → public/screenshots/*.webp
```

## How it works

### Themes

- Light / dark themes are driven by a `.dark` class on `<html>` and CSS custom properties in `src/index.css`.
- `index.html` runs a tiny inline script before first paint so there is **no flash of the wrong theme**.
- The choice is stored in `localStorage` under `zangetsu-theme`; until a visitor chooses explicitly, the site follows `prefers-color-scheme`.
- Palette is intentionally tight: obsidian `#09090B` / `#111113`, white `#FFFFFF` / `#FAFAFA`, neutral grays, and crimson `#DC2626` / `#E11D48` accents.
- The site never draws synthetic app UI: every product visual is a real screenshot slot (see **Screenshots** below).

### Release data

- `src/hooks/ReleasesProvider.tsx` loads the latest stable releases, repo stats (stars / forks) and the Windows desktop release from the public GitHub API (`src/lib/github.ts`).
- Responses are cached in `sessionStorage` for 10 minutes and every request has a 9 second timeout.
- If GitHub is unreachable, rate-limited or returns nothing, the site falls back to the static snapshot in `src/config/releases.ts` and every download button points at GitHub Releases instead of guessing asset URLs.
- Download variants (`arm64-v8a`, `armeabi-v7a`, `universal`, `tv-beta`, iOS `.ipa`, Apple TV `.ipa`, Windows `.exe` / `.zip`) are matched from real asset names by `findAsset()`.
- The Apple TV card always names the release that actually carries the tvOS build (`v2.3.8.1` at the time of writing).

### Downloads tabs

- The active platform tab lives in the URL as `?platform=android|android-tv|ios|windows`, so links like `/?platform=ios#downloads` open the right tab and can be shared.
- `ScrollManager` handles route changes and `#hash` scrolling while ignoring `?platform=`-only updates.

### Password reset

- `/reset-password` reads `userId` and `secret` straight from the URL, so refreshing or opening the link from an email keeps working.
- It sends `PUT {endpoint}/account/recovery` to Appwrite with the `X-Appwrite-Project` header and `{ userId, secret, password }`, matching the Zangetsu app's existing web reset flow.
- If parameters are missing, the form is replaced by a clear "invalid or expired link" state.

### Screenshots

The site contains **zero coded or illustrated app mockups**. Product visuals are real screenshot slots defined in `src/config/screenshots.ts` and rendered by `src/components/ScreenshotFrame.tsx`. There are 12 slots covering the hero showcase, the four-way surface switcher, and the feature highlights (including dedicated TV and Windows desktop spaces).

1. Drop untouched captures into `assets/raw-screenshots/` using the exact filenames listed in `assets/raw-screenshots/README.txt`.
2. Run `pnpm screenshots:prep` (or `npm run screenshots:prep`). The script **never modifies or deletes originals** — it trims only OS-level clutter and writes crisp `.webp` files (quality 92) to `public/screenshots/`.
   - Default crops: portrait phone trims ~4.5% from the top and ~4% from the bottom; landscape phone is untouched; TV auto-trims uniform black letterbox bars (max 6% per side); desktop is untouched by default.
   - Per-image overrides live on each slot in `src/config/screenshots.ts` as `crop: { top, right, bottom, left }` (pixels or `%` strings) and take precedence over presets and TV auto-detection.
3. Until a processed `.webp` exists, the UI shows a minimal missing-asset frame with the exact expected filename — never fake UI.

### Guide & repositories

- `/guide` is generated from verified facts only; `/install` redirects to it.
- Source ecosystems and the repository table live in `src/config/repositories.ts`. Repository URLs are **not invented**: entries with `url: null` render as “URL pending” and carry a `todo` note until the real URL is verified and added.

### Links

Every external destination (GitHub, Discord, Telegram, Reddit, TestFlight, App Store, GPL license, Appwrite) lives in **`src/config/links.ts`**. Update URLs there only.

## Project layout

```
public/
  brand/            Zangetsu mark
  screenshots/      Generated .webp screenshots (created by `pnpm screenshots:prep`)
  logos/            Third-party tracker / ecosystem icons (rendered monochrome)
  favicon.png
  share.jpg         Social share image (1200×630), rendered from scripts/og.html
  og.png            Previous share image, kept for old links
  site.webmanifest, robots.txt, sitemap.xml, _redirects
src/
  components/       Navbar, Footer, ThemeToggle, BrandIcons, Reveal, ScrollManager, ScreenshotFrame…
    home/           Home page sections (Hero, Surfaces, Modes, FeaturesBento, Downloads, Changelog, Community, Faq…)
  config/           links.ts (all URLs), releases.ts (fallback snapshot), screenshots.ts (slot manifest), repositories.ts
  hooks/            Theme + Releases providers, useDocumentTitle
  lib/              GitHub fetching, formatting, UI class helpers
  pages/            HomePage, GuidePage, ResetPasswordPage, NotFoundPage
  index.css         Tailwind v4 theme tokens, base styles, animations
scripts/
  prepare-screenshots.mjs   Non-destructive screenshot cropper (sharp)
assets/
  raw-screenshots/          Untouched screenshot uploads + README.txt (never modified)
```

## Deployment notes

- The site is a single-page app. `public/_redirects` (Netlify / Cloudflare Pages) and `vercel.json` (Vercel) provide SPA fallbacks. On any other static host, rewrite unknown paths to `/index.html`.
- No backend, analytics, cookies or login/signup flows are part of this site.

## Credits

- Zangetsu is Copyright © 2026 Krishna Vishwakarma and licensed under **GNU GPL-3.0**.
- Zangetsu is a tracking and management tool only. It does not host, provide, distribute or maintain streaming content or extensions.
