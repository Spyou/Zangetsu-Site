# React Site Rebuild with Live Auth Preservation — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace `Spyou/Zangetsu-Site`'s static landing page with the React/Vite/TypeScript redesign while preserving all live Supabase password-reset, TV pairing, and deep-link routes and keeping GitHub Pages deployment working from `main`.

**Architecture:** Put the Vite source in `site/`, mirror its built output into the repo root with `scripts/sync-pages.mjs` so legacy GitHub Pages (serving from `/` on `main`) works without a settings change. Preserve `open/`, `pair/`, `tv-connect/`, CNAME, verification files, icons, and `llms.txt` verbatim; port the root Supabase recovery script into a testable TypeScript module used by `ResetPasswordPage`.

**Tech Stack:** React 19, Vite 8, TypeScript, Tailwind CSS v4, Framer Motion, React Router, Node built-in test runner, Supabase Auth JS v2 loaded lazily.

**Spec:** `https://github.com/Spyou/Zangetsu-Site` (`main` at commit 899703f), plus the local `zangetsu-online` design/screenshot manifest.

## Global Constraints

- Preserve every currently working auth URL: `/` recovery links (`?token_hash=…&type=recovery`, `#access_token=…&type=recovery`, `?auth=vps`), `/open/`, `/pair/`, `/tv-connect/`, and `/install/` → `/guide/#start`.
- Keep `CNAME` (`zangetsu.online`), `google80230723763420b3.html`, `apple-touch-icon.png`, `favicon-16.png`, `favicon-32.png`, `icon-512.png`, `llms.txt`, and `tests/` intact.
- Supabase Cloud (`https://eogwzrlfoercfwcfwlmv.supabase.co`) and VPS (`https://sb.zangetsu.online`) public anon keys come verbatim from upstream `index.html`; never embed service-role keys.
- Recovery auth options remain `detectSessionInUrl: false`, `persistSession: false`, `autoRefreshToken: false`, `flowType: 'implicit'`.
- Zero fabricated app screenshots or invented repository URLs; all 12 screenshot slots and 8 repository URL TODOs remain explicit.

## Review Focus

- Recovery links from unknown issuers, duplicate/malformed selectors, or hash+query conflicts must fail closed and never call Auth.
- Landing visitors at `/` must not download or initialize Supabase Auth.
- A recovery session must be verified before the submit button enables; rejected updates must be retryable.
- GitHub Pages deep links (`/guide`, `/guide/`, `/install/`, `/reset-password`) must resolve to the SPA or redirect, and `/open/`, `/pair/`, `/tv-connect/` must remain static.
- Root build output must not delete `CNAME`, verification files, or the static auth directories.

## Tasks

### Task 1: Port Supabase recovery into a testable module + React page

**Files:**
- Create: `site/src/config/auth.ts`, `site/src/lib/passwordReset.ts`, `tests/password-reset.test.mjs`
- Modify: `site/src/pages/ResetPasswordPage.tsx`, `site/src/App.tsx`, `site/src/config/links.ts`, `site/src/components/ScrollManager.tsx`, `site/README.md`

**Interfaces:**
- `isPasswordRecoveryLink(location: { search: string; hash: string }): boolean`
- `createRecoveryFlow(location, deps): { getState(), subscribe(fn), submit(password, confirm), destroy() }`
- `RecoveryFlowState = { status: 'invalid' | 'verifying' | 'ready' | 'submitting' | 'success' | 'error'; message: string }`

- [ ] **Step 1: Write failing tests** covering all 11 upstream reset cases against `createRecoveryFlow`.
- [ ] **Step 2: Run `node --test tests/password-reset.test.mjs` and confirm failures.**
- [ ] **Step 3: Implement `auth.ts` + `passwordReset.ts` and wire `ResetPasswordPage`/`App`.**
- [ ] **Step 4: Run tests, `pnpm lint`, `pnpm build`; all pass.**
- [ ] **Step 5: Commit `auth-preserving reset flow`.**

### Task 2: Preserve legacy static routes, metadata, and tests

**Files:**
- Create: `site/public/open/index.html`, `site/public/pair/index.html`, `site/public/tv-connect/index.html`, `site/public/install/index.html`, `site/public/CNAME`, `site/public/google80230723763420b3.html`, `site/public/apple-touch-icon.png`, `site/public/favicon-16.png`, `site/public/favicon-32.png`, `site/public/icon-512.png`, `site/public/llms.txt`, `tests/tv-pairing.test.cjs`
- Modify: `site/index.html`, `README.md`

- [ ] **Step 1: Copy upstream static routes/tests/metadata verbatim into `site/public/` and `tests/`.**
- [ ] **Step 2: Update `site/index.html` favicon links; update README to document the hybrid layout and deployment.**
- [ ] **Step 3: Run `node --test tests/tv-pairing.test.cjs`; all pass.**
- [ ] **Step 4: Commit `preserve static auth and pairing routes`.**

### Task 3: Hybrid Vite source + GitHub Pages root sync

**Files:**
- Create: `package.json` (root), `scripts/sync-pages.mjs`, `.github/workflows/ci.yml`
- Modify: `site/vite.config.ts`, `site/package.json` (scripts only)

- [ ] **Step 1: Move Vite project files into `site/` and add root orchestration scripts.**
- [ ] **Step 2: Implement `scripts/sync-pages.mjs` to mirror `site/dist` to root, emit `404.html`, `guide/index.html`, `reset-password/index.html`, and assert preserved files exist.**
- [ ] **Step 3: Run `pnpm build` from root and verify root `index.html`, `assets/`, `404.html`, `guide/`, `install/`, `open/`, `pair/`, `tv-connect/`, `CNAME`, `llms.txt`, and `tests/`.**
- [ ] **Step 4: Run full `pnpm test`, `pnpm lint`, `pnpm build`; all pass.**
- [ ] **Step 5: Commit `vite source with legacy pages sync`.**

### Task 4: Browser verification and pull request

- [ ] **Step 1: Serve root statically and verify `/`, `/guide`, `/guide/`, `/install/`, `/reset-password`, `/open/?s=x&u=y`, `/pair/?code=ABCDEFGH`, `/tv-connect/` in Chromium.**
- [ ] **Step 2: Verify Supabase recovery flow in Chromium with stubbed SDK (Cloud, VPS, invalid, landing).**
- [ ] **Step 3: Push `react-site-rebuild` to `frmewtwo/Zangetsu-Site` and open PR against `Spyou/Zangetsu-Site:main` with verification results and pending screenshot/repo URL TODOs.**
