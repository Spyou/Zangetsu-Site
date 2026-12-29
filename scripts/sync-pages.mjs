/**
 * Mirror `site/dist` into the repository root for legacy GitHub Pages.
 *
 * GitHub Pages is configured to serve `main` from "/" (no Actions build), so
 * the built site has to live at the root. The Vite source stays in `site/` so
 * the two index.html files never collide. Run after `pnpm --dir site build`.
 */
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const dist = path.join(root, 'site', 'dist')
const distIndex = path.join(dist, 'index.html')

function assert(condition, message) {
  if (!condition) {
    console.error(`sync-pages: ${message}`)
    process.exit(1)
  }
}

assert(fs.existsSync(distIndex), 'site/dist/index.html is missing — run `pnpm --dir site build` first.')

const generatedFiles = [
  'index.html',
  '404.html',
  '_redirects',
  'favicon.png',
  'og.png',
  'share.jpg',
  'robots.txt',
  'sitemap.xml',
  'site.webmanifest',
]
const generatedDirs = ['assets', 'fonts', 'logos', 'brand', 'guide', 'install', 'reset-password', 'screenshots']

// Crucial: CNAME, google80230723763420b3.html, icons, llms.txt, open/, pair/,
// tv-connect/, tests/, site/, scripts/ and docs/ are NEVER deleted here.
for (const file of generatedFiles) {
  fs.rmSync(path.join(root, file), { force: true })
}
for (const dir of generatedDirs) {
  fs.rmSync(path.join(root, dir), { recursive: true, force: true })
}

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true })
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name)
    const dest = path.join(to, entry.name)
    if (entry.isDirectory()) {
      copyDir(src, dest)
    } else if (entry.isFile()) {
      fs.copyFileSync(src, dest)
    }
  }
}

copyDir(dist, root)

const html = fs.readFileSync(distIndex, 'utf8')

function replaceAll(source, pairs) {
  return pairs.reduce((text, [from, to]) => {
    assert(text.includes(from), `index.html no longer contains: ${from}`)
    return text.replaceAll(from, to)
  }, source)
}

// Search engines and link previews read the raw HTML, so give each route its own.
const routeHtml = {
  '404.html': html,
  'guide/index.html': replaceAll(html, [
    ['<title>Zangetsu — Anime, movies, manga & light novels in one place</title>', '<title>Guide — Zangetsu</title>'],
    ['<link rel="canonical" href="https://zangetsu.online/" />', '<link rel="canonical" href="https://zangetsu.online/guide/" />'],
    ['property="og:url" content="https://zangetsu.online/"', 'property="og:url" content="https://zangetsu.online/guide/"'],
    ['Zangetsu — Everything you watch & read, in one place', 'Zangetsu — Guide'],
    ['Anime, movies, TV, manga and light novels. Tracked, synced and ready to play. Free, open source, zero ads.', 'Installing, adding sources, fixing playback, and Android TV setup.'],
  ]),
  'reset-password/index.html': replaceAll(html, [
    ['<link rel="canonical" href="https://zangetsu.online/" />', '<meta name="robots" content="noindex" />'],
  ]),
}
// GitHub Pages has no SPA rewrite: 404.html and per-route index.html copies
// let deep links like /guide, /reset-password and /install/ reach the app.
for (const [routeFile, content] of Object.entries(routeHtml)) {
  fs.mkdirSync(path.dirname(path.join(root, routeFile)), { recursive: true })
  fs.writeFileSync(path.join(root, routeFile), content)
}

const required = [
  'index.html',
  '404.html',
  'assets',
  'fonts',
  'logos',
  'CNAME',
  'llms.txt',
  'google80230723763420b3.html',
  'apple-touch-icon.png',
  'favicon-16.png',
  'favicon-32.png',
  'icon-512.png',
  'open/index.html',
  'pair/index.html',
  'tv-connect/index.html',
  'install/index.html',
  'guide/index.html',
  'reset-password/index.html',
  'tests/password-reset.test.mjs',
  'tests/tv-pairing.test.cjs',
  'site/package.json',
]
for (const file of required) {
  assert(fs.existsSync(path.join(root, file)), `missing required root path: ${file}`)
}

console.log('sync-pages: built site mirrored to repo root; static auth routes and metadata preserved.')
