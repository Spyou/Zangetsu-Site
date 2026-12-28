/**
 * Single source of truth for every real Zangetsu screenshot slot on the site.
 *
 * - Raw uploads live in `assets/raw-screenshots/` and are NEVER modified.
 * - `npm run screenshots:prep` reads each raw file, trims only OS-level clutter
 *   (status bar, gesture/nav bar, window chrome, letterbox bars) and writes a
 *   crisp `.webp` (quality 92) to `public/screenshots/`.
 * - Until a real file exists, the UI renders a minimal missing-asset frame with
 *   the exact expected filename instead of inventing fake UI.
 *
 * This file is plain erasable TypeScript so `scripts/prepare-screenshots.mjs`
 * can import it directly with Node's built-in type stripping.
 */

export type ScreenshotDevice = 'phone' | 'tv' | 'desktop'

export type ScreenshotSection = 'Hero Showcase' | 'Surface Switcher' | 'Key Feature Highlights'

/** Crop insets in pixels (`120`) or percent of the source dimension (`'4.5%'`). */
export interface CropInsets {
  top?: number | string
  right?: number | string
  bottom?: number | string
  left?: number | string
}

export interface ScreenshotSlot {
  /** Stable identifier used by components. */
  id: string
  /** Exact filename we expect in `assets/raw-screenshots/` (shown in the missing frame). */
  filename: string
  /** Path to the untouched original upload. */
  rawPath: string
  /** Path to the processed `.webp` served by Vite. */
  outputPath: string
  deviceType: ScreenshotDevice
  alt: string
  section: ScreenshotSection
  /** Human-readable orientation/aspect hint. The leading `A:B` also drives the frame ratio. */
  recommendedAspect: string
  /** Short caption shown under the frame where useful. */
  caption: string
  /**
   * Optional per-image overrides, merged over the device preset.
   * Example: `crop: { top: '3.5%', bottom: 120 }`.
   */
  crop?: CropInsets
}

export const SCREENSHOT_RAW_DIR = 'assets/raw-screenshots'
export const SCREENSHOT_PUBLIC_DIR = 'public/screenshots'

export const screenshotSlots = [
  /* ------------------------------ Hero Showcase ----------------------------- */
  {
    id: 'hero-phone-home',
    filename: 'hero-phone-home.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/hero-phone-home.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/hero-phone-home.webp`,
    deviceType: 'phone',
    alt: 'Zangetsu home screen on an Android phone, showing Continue Watching and Trending rows.',
    section: 'Hero Showcase',
    recommendedAspect: '9:20 portrait (1080 × 2400 or similar)',
    caption: 'Android phone · home screen',
  },
  {
    id: 'hero-tv-home',
    filename: 'hero-tv-home.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/hero-tv-home.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/hero-tv-home.webp`,
    deviceType: 'tv',
    alt: 'Zangetsu Android TV 10-foot home screen with the left navigation rail and a featured row.',
    section: 'Hero Showcase',
    recommendedAspect: '16:9 landscape (1920 × 1080 or 4K capture)',
    caption: 'Android TV · 10-foot home screen',
  },

  /* ----------------------------- Surface Switcher ---------------------------- */
  {
    id: 'surface-android-phone',
    filename: 'surface-android-phone.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/surface-android-phone.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/surface-android-phone.webp`,
    deviceType: 'phone',
    alt: 'Zangetsu on Android phone: home feed with continue watching and trending titles.',
    section: 'Surface Switcher',
    recommendedAspect: '9:20 portrait (1080 × 2400 or similar)',
    caption: 'Android phone',
  },
  {
    id: 'surface-android-tv',
    filename: 'surface-android-tv.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/surface-android-tv.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/surface-android-tv.webp`,
    deviceType: 'tv',
    alt: 'Zangetsu on Android TV: 10-foot D-pad interface with the left navigation rail.',
    section: 'Surface Switcher',
    recommendedAspect: '16:9 landscape (1920 × 1080 or 4K capture)',
    caption: 'Android TV',
  },
  {
    id: 'surface-ios',
    filename: 'surface-ios.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/surface-ios.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/surface-ios.webp`,
    deviceType: 'phone',
    alt: 'Zangetsu on iPhone (TestFlight beta): home or player screen with Dynamic Island.',
    section: 'Surface Switcher',
    recommendedAspect: '9:19.5 portrait (1179 × 2556 or similar)',
    caption: 'iOS · TestFlight beta',
  },
  {
    id: 'surface-windows',
    filename: 'surface-windows.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/surface-windows.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/surface-windows.webp`,
    deviceType: 'desktop',
    alt: 'Zangetsu Desktop beta on Windows: wide library view in a desktop window.',
    section: 'Surface Switcher',
    recommendedAspect: '16:10 landscape (1920 × 1200 or similar)',
    caption: 'Windows desktop · beta',
  },

  /* -------------------------- Key Feature Highlights ------------------------- */
  {
    id: 'feature-player',
    filename: 'feature-player.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/feature-player.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/feature-player.webp`,
    deviceType: 'phone',
    alt: 'Zangetsu video player during playback with playback controls and subtitles.',
    section: 'Key Feature Highlights',
    recommendedAspect: '20:9 landscape (2400 × 1080 or similar)',
    caption: 'Player · 4K HDR, Anime4K & subtitles',
    // Landscape phone captures have no top status bar or bottom gesture bar, so
    // the portrait phone preset is skipped. Add overrides here if yours does.
  },
  {
    id: 'feature-tv',
    filename: 'feature-tv.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/feature-tv.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/feature-tv.webp`,
    deviceType: 'tv',
    alt: 'Zangetsu on Android TV: 10-foot home screen with the D-pad focus ring on a poster.',
    section: 'Key Feature Highlights',
    recommendedAspect: '16:9 landscape (1920 × 1080 or 4K capture)',
    caption: 'Android TV · D-pad interface',
  },
  {
    id: 'feature-desktop',
    filename: 'feature-desktop.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/feature-desktop.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/feature-desktop.webp`,
    deviceType: 'desktop',
    alt: 'Zangetsu Desktop beta on Windows showing the wide library view in a desktop window.',
    section: 'Key Feature Highlights',
    recommendedAspect: '16:10 landscape (1920 × 1200 or similar)',
    caption: 'Windows desktop · beta',
    // Desktop captures are kept whole by default (no OS bars to trim).
    // Add a `crop: { top, right, bottom, left }` override here if yours has window chrome.
  },
  {
    id: 'feature-manga',
    filename: 'feature-manga.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/feature-manga.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/feature-manga.webp`,
    deviceType: 'phone',
    alt: 'Zangetsu manga reader showing a chapter page with reading progress.',
    section: 'Key Feature Highlights',
    recommendedAspect: '9:20 portrait (1080 × 2400 or similar)',
    caption: 'Manga reader',
  },
  {
    id: 'feature-light-novel',
    filename: 'feature-light-novel.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/feature-light-novel.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/feature-light-novel.webp`,
    deviceType: 'phone',
    alt: 'Zangetsu light novel reader showing chapter text and reading progress.',
    section: 'Key Feature Highlights',
    recommendedAspect: '9:20 portrait (1080 × 2400 or similar)',
    caption: 'Light novel reader',
  },
  {
    id: 'feature-sources',
    filename: 'feature-sources.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/feature-sources.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/feature-sources.webp`,
    deviceType: 'phone',
    alt: 'Sources screen in Zangetsu (Settings → Sources) listing installed ecosystems and sources.',
    section: 'Key Feature Highlights',
    recommendedAspect: '9:20 portrait (1080 × 2400 or similar)',
    caption: 'Sources · installed repos & extensions',
  },
] as const satisfies readonly ScreenshotSlot[]

export type ScreenshotId = (typeof screenshotSlots)[number]['id']

const slotById = new Map<string, ScreenshotSlot>(screenshotSlots.map((slot) => [slot.id, slot]))

export function getScreenshot(id: ScreenshotId): ScreenshotSlot {
  const slot = slotById.get(id)
  if (!slot) throw new Error(`Unknown screenshot slot: ${id}`)
  return slot
}

/** Public URL Vite serves the processed image from (strips the `public/` prefix). */
export function screenshotSrc(slot: ScreenshotSlot): string {
  return slot.outputPath.replace(/^public\//, '/')
}

/** Parses the leading `A:B` token from `recommendedAspect` into a CSS `aspect-ratio` value. */
export function screenshotAspectRatio(slot: ScreenshotSlot): string {
  const match = /^(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)/.exec(slot.recommendedAspect)
  return match ? `${match[1]} / ${match[2]}` : '16 / 9'
}

export function isPortraitSlot(slot: ScreenshotSlot): boolean {
  const [w, h] = screenshotAspectRatio(slot)
    .split('/')
    .map((part) => Number(part))
  return w < h
}
