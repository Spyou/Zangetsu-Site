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
    alt: 'Zangetsu home screen on an Android phone, with a featured anime and a Recently released row.',
    section: 'Hero Showcase',
    recommendedAspect: '9:18.3 portrait after cropping (1080 × 2400 capture)',
    caption: 'Android phone · home screen',
  },
  {
    id: 'hero-tv-home',
    filename: 'hero-tv-home.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/hero-tv-home.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/hero-tv-home.webp`,
    deviceType: 'tv',
    alt: 'Zangetsu home screen on Android TV, with the left navigation rail and a Trending row.',
    section: 'Hero Showcase',
    recommendedAspect: '16:9 landscape (1920 × 1080 or 4K capture)',
    caption: 'Android TV · 10-foot home screen',
    crop: { top: 0, right: 0, bottom: 0, left: 0 },
  },

  /* ----------------------------- Surface Switcher ---------------------------- */
  {
    id: 'surface-android-phone',
    filename: 'surface-android-phone.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/surface-android-phone.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/surface-android-phone.webp`,
    deviceType: 'phone',
    alt: 'A title page in Zangetsu on an Android phone, with Play, download and episode controls.',
    section: 'Surface Switcher',
    recommendedAspect: '9:18.3 portrait after cropping (1080 × 2400 capture)',
    caption: 'Title page',
  },
  {
    id: 'mobile-overview',
    filename: 'mobile-overview.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/mobile-overview.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/mobile-overview.webp`,
    deviceType: 'phone',
    alt: 'The overview of Frieren in Zangetsu, with story, genres, cast and seasons.',
    section: 'Surface Switcher',
    recommendedAspect: '9:18.3 portrait after cropping (1080 × 2400 capture)',
    caption: 'Story, cast and seasons',
  },
  {
    id: 'mobile-search',
    filename: 'mobile-search.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/mobile-search.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/mobile-search.webp`,
    deviceType: 'phone',
    alt: 'Search results for Frieren in Zangetsu.',
    section: 'Surface Switcher',
    recommendedAspect: '9:18.3 portrait after cropping (1080 × 2400 capture)',
    caption: 'Search',
  },
  {
    id: 'mobile-manga',
    filename: 'mobile-manga.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/mobile-manga.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/mobile-manga.webp`,
    deviceType: 'phone',
    alt: 'The manga home in Zangetsu, with Recently released and Trending rows.',
    section: 'Surface Switcher',
    recommendedAspect: '9:18.3 portrait after cropping (1080 × 2400 capture)',
    caption: 'Manga home',
  },
  {
    id: 'mobile-novels',
    filename: 'mobile-novels.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/mobile-novels.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/mobile-novels.webp`,
    deviceType: 'phone',
    alt: 'The light novel home in Zangetsu, with a Top rated row.',
    section: 'Surface Switcher',
    recommendedAspect: '9:18.3 portrait after cropping (1080 × 2400 capture)',
    caption: 'Light novel home',
  },
  {
    id: 'surface-android-tv',
    filename: 'surface-android-tv.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/surface-android-tv.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/surface-android-tv.webp`,
    deviceType: 'tv',
    alt: 'A title page in Zangetsu on Android TV, with Play and quick action buttons.',
    section: 'Surface Switcher',
    recommendedAspect: '16:9 landscape (1920 × 1080 or 4K capture)',
    caption: 'Android TV',
    crop: { top: 0, right: 0, bottom: 0, left: 0 },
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
    alt: 'The Zangetsu video player showing the open movie Sintel with playback controls.',
    section: 'Key Feature Highlights',
    recommendedAspect: '20:9 landscape (2400 × 1080 or similar)',
    caption: 'Player · 4K HDR, Anime4K & subtitles',
    // Landscape phone captures have no top status bar or bottom gesture bar, so
    // the portrait phone preset is skipped. Add overrides here if yours does.
  },
  {
    id: 'feature-manga',
    filename: 'feature-manga.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/feature-manga.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/feature-manga.webp`,
    deviceType: 'phone',
    alt: 'The Zangetsu manga reader showing a page of the free comic Pepper & Carrot.',
    section: 'Key Feature Highlights',
    recommendedAspect: '9:19.1 portrait after cropping (1080 × 2400 capture)',
    caption: 'Manga reader',
    crop: { top: 108, bottom: 0 },
  },
  {
    id: 'feature-light-novel',
    filename: 'feature-light-novel.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/feature-light-novel.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/feature-light-novel.webp`,
    deviceType: 'phone',
    alt: 'Zangetsu light novel reader showing the first chapter of Alice in Wonderland.',
    section: 'Key Feature Highlights',
    recommendedAspect: '9:18.3 portrait after cropping (1080 × 2400 capture)',
    caption: 'Light novel reader',
  },
  {
    id: 'feature-sources',
    filename: 'feature-sources.jpg',
    rawPath: `${SCREENSHOT_RAW_DIR}/feature-sources.jpg`,
    outputPath: `${SCREENSHOT_PUBLIC_DIR}/feature-sources.webp`,
    deviceType: 'phone',
    alt: 'The Sources settings screen in Zangetsu, with source priority, health checks and updates.',
    section: 'Key Feature Highlights',
    recommendedAspect: '9:18.3 portrait after cropping (1080 × 2400 capture)',
    caption: 'Settings → Sources',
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
