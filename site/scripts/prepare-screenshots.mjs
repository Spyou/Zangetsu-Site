#!/usr/bin/env node
/**
 * prepare-screenshots.mjs — non-destructive screenshot cropper for zangetsu.online
 *
 * Reads untouched uploads from assets/raw-screenshots/, trims ONLY OS-level
 * clutter (status bar, gesture/nav bar, uniform letterbox bars, configured
 * window chrome) and writes crisp .webp files (quality 92) to
 * public/screenshots/. Originals are never modified or deleted.
 *
 * Usage:
 *   npm run screenshots:prep
 *
 * Manifest + per-image crop overrides: src/config/screenshots.ts
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { SCREENSHOT_PUBLIC_DIR, screenshotSlots } from '../src/config/screenshots.ts'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')

const outDir = path.join(projectRoot, SCREENSHOT_PUBLIC_DIR)
fs.mkdirSync(outDir, { recursive: true })

const WEBP_QUALITY = 92
const FALLBACK_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp']
const MAX_BLACK_BAR_FRACTION = 0.06 // never auto-trim more than 6% per side
const MIN_REMAINING_FRACTION = 0.5 // refuse crops that would remove half the image

/**
 * Device presets. Portrait phone captures get the status bar (~4.5%) and the
 * gesture/nav bar (~4%) trimmed; landscape phone captures (e.g. the video
 * player) are left untouched so playback controls are never clipped. TV
 * letterbox bars are detected separately on the actual pixels.
 */
function presetFor(deviceType, rotatedWidth, rotatedHeight) {
  if (deviceType === 'phone' && rotatedHeight > rotatedWidth) {
    return { top: '4.5%', bottom: '4%', left: 0, right: 0 }
  }
  if (deviceType === 'phone') {
    // Landscape phone capture: no top status bar / bottom gesture bar.
    return { top: 0, bottom: 0, left: 0, right: 0 }
  }
  // tv: uniform black borders are auto-detected below.
  // desktop: no default crop; configure `crop` in the manifest to trim chrome.
  return { top: 0, bottom: 0, left: 0, right: 0 }
}

/** Parses a pixel number or a `'12%'` / `'48px'` string into whole pixels. */
function parseInset(value, total) {
  if (value === undefined || value === null) return 0
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new Error(`Invalid crop value: ${value}`)
    return Math.round(value)
  }
  const text = String(value).trim()
  const percent = /^(-?\d+(?:\.\d+)?)%$/.exec(text)
  if (percent) return Math.round((Number(percent[1]) / 100) * total)
  const pixels = /^(-?\d+(?:\.\d+)?)(?:px)?$/.exec(text)
  if (pixels) return Math.round(Number(pixels[1]))
  throw new Error(`Invalid crop value "${value}" (use a pixel number or a percent string like "4.5%")`)
}

/**
 * Detects uniform near-black bars along each edge (letterboxing). Scans from
 * each edge while the row/column is essentially all black, capped at
 * MAX_BLACK_BAR_FRACTION so intentional dark app chrome is never eaten.
 */
function detectBlackBorders(data, width, height, channels) {
  const THRESHOLD = 18
  const maxRowNoise = 0.002 // allow a few compression-noise pixels
  const maxY = Math.min(Math.floor(height * MAX_BLACK_BAR_FRACTION), Math.floor(height / 4))
  const maxX = Math.min(Math.floor(width * MAX_BLACK_BAR_FRACTION), Math.floor(width / 4))

  const rowIsBlack = (y) => {
    let nonBlack = 0
    const limit = Math.max(1, Math.floor(width * maxRowNoise))
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * channels
      if (Math.max(data[i], data[i + 1], data[i + 2]) > THRESHOLD) {
        if (++nonBlack > limit) return false
      }
    }
    return true
  }
  const colIsBlack = (x) => {
    let nonBlack = 0
    const limit = Math.max(1, Math.floor(height * maxRowNoise))
    for (let y = 0; y < height; y++) {
      const i = (y * width + x) * channels
      if (Math.max(data[i], data[i + 1], data[i + 2]) > THRESHOLD) {
        if (++nonBlack > limit) return false
      }
    }
    return true
  }

  let top = 0
  while (top < maxY && rowIsBlack(top)) top++
  let bottom = 0
  while (bottom < maxY && rowIsBlack(height - 1 - bottom)) bottom++
  let left = 0
  while (left < maxX && colIsBlack(left)) left++
  let right = 0
  while (right < maxX && colIsBlack(width - 1 - right)) right++

  // A bar that keeps going past the cap is probably part of the UI, not a bar.
  if (top >= maxY) top = 0
  if (bottom >= maxY) bottom = 0
  if (left >= maxX) left = 0
  if (right >= maxX) right = 0
  return { top, bottom, left, right }
}

/** Resolves the raw upload: exact path first, then the same stem with other common extensions. */
function resolveRawFile(slot) {
  const candidates = [slot.rawPath]
  const parsed = path.parse(slot.rawPath)
  for (const ext of FALLBACK_EXTENSIONS) {
    const candidate = path.join(parsed.dir, `${parsed.name}${ext}`)
    if (!candidates.includes(candidate)) candidates.push(candidate)
  }
  for (const candidate of candidates) {
    const absolute = path.join(projectRoot, candidate)
    if (fs.existsSync(absolute) && fs.statSync(absolute).isFile()) return { relative: candidate, absolute }
  }
  return null
}

function parseLeadingRatio(slot) {
  const match = /^(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)/.exec(slot.recommendedAspect)
  return match ? Number(match[1]) / Number(match[2]) : null
}

const processed = []
const missing = []
const failed = []

for (const slot of screenshotSlots) {
  const raw = resolveRawFile(slot)
  if (!raw) {
    missing.push(slot)
    console.log(`…  missing  ${slot.filename.padEnd(26)} (expected at ${slot.rawPath})`)
    continue
  }

  try {
    // Decode once, honouring EXIF orientation, so crop math uses final pixels.
    const { data, info } = await sharp(raw.absolute, { failOn: 'none' })
      .rotate()
      .toColourspace('srgb')
      .raw()
      .toBuffer({ resolveWithObject: true })
    const { width, height, channels } = info

    const preset = presetFor(slot.deviceType, width, height)
    const autoBlack =
      slot.deviceType === 'tv' ? detectBlackBorders(data, width, height, channels) : { top: 0, bottom: 0, left: 0, right: 0 }
    const overrides = slot.crop ?? {}

    // Precedence: explicit per-side override > TV auto-detected bar > device preset.
    const inset = (side) => {
      if (overrides[side] !== undefined) return parseInset(overrides[side], side === 'left' || side === 'right' ? width : height)
      if (autoBlack[side] > 0) return autoBlack[side]
      return parseInset(preset[side], side === 'left' || side === 'right' ? width : height)
    }

    const top = Math.max(0, inset('top'))
    const bottom = Math.max(0, inset('bottom'))
    const left = Math.max(0, inset('left'))
    const right = Math.max(0, inset('right'))

    const outWidth = width - left - right
    const outHeight = height - top - bottom
    if (outWidth < 16 || outHeight < 16 || outWidth < width * MIN_REMAINING_FRACTION || outHeight < height * MIN_REMAINING_FRACTION) {
      throw new Error(
        `crop would leave ${outWidth}×${outHeight} from ${width}×${height} (must keep at least ${Math.round(MIN_REMAINING_FRACTION * 100)}% per side)`,
      )
    }

    const outputAbsolute = path.join(projectRoot, slot.outputPath)
    fs.mkdirSync(path.dirname(outputAbsolute), { recursive: true })

    const pipeline = sharp(data, { raw: { width, height, channels } })
    await (outWidth === width && outHeight === height
      ? pipeline
      : pipeline.extract({ left, top, width: outWidth, height: outHeight })
    )
      .webp({ quality: WEBP_QUALITY, effort: 4 })
      .toFile(outputAbsolute)

    const cropNote = [top && `top ${top}`, bottom && `bottom ${bottom}`, left && `left ${left}`, right && `right ${right}`]
      .filter(Boolean)
      .join(', ')
    console.log(
      `✓  ${path.basename(raw.relative).padEnd(26)} → ${slot.outputPath}  ${width}×${height} → ${outWidth}×${outHeight}${cropNote ? `  (crop ${cropNote})` : '  (no crop)'}`,
    )
    processed.push({ slot, raw: raw.relative, width, height, outWidth, outHeight })
  } catch (error) {
    failed.push({ slot, error })
    console.log(`✗  failed   ${slot.filename.padEnd(26)} ${error instanceof Error ? error.message : String(error)}`)
  }
}

/* --------------------------------- Summary -------------------------------- */
console.log('\n──────── Screenshot prep summary ────────')
console.log(`Processed: ${processed.length}   Missing: ${missing.length}   Failed: ${failed.length}`)

if (missing.length > 0) {
  console.log('\nStill missing from assets/raw-screenshots/:')
  for (const slot of missing) {
    console.log(`  • ${slot.filename.padEnd(26)} ${slot.section} — ${slot.recommendedAspect}`)
  }
  console.log('Upload the files above (originals stay untouched) and run `npm run screenshots:prep` again.')
}

if (failed.length > 0) {
  console.log('\nFailures:')
  for (const { slot, error } of failed) {
    console.log(`  • ${slot.filename}: ${error instanceof Error ? error.message : String(error)}`)
  }
  process.exitCode = 1
}

// Surface aspect drift as a gentle hint (no clipping happens either way — frames use object-fit: contain).
for (const item of processed) {
  const expected = parseLeadingRatio(item.slot)
  const actual = item.outWidth / item.outHeight
  if (expected && Math.abs(actual - expected) / expected > 0.08) {
    console.log(
      `  note: ${item.slot.filename} is ${actual.toFixed(2)}:1 after cropping; frame expects ${expected.toFixed(2)}:1 — it will letterbox inside the frame.`,
    )
  }
}
