import { useState } from 'react'
import { ImageIcon } from 'lucide-react'
import {
  screenshotAspectRatio,
  screenshotSrc,
  type ScreenshotSlot,
} from '../config/screenshots'
import { cn } from '../lib/ui'

type LoadState = 'loading' | 'ready' | 'missing'

interface ScreenshotFrameProps {
  slot: ScreenshotSlot
  /**
   * `false` (default): the frame fills the available width and its height comes
   * from the slot's recommended aspect ratio.
   * `true`: the frame fills a parent-defined height (e.g. a fixed-height stage)
   * and its width comes from the aspect ratio — use it for portrait captures.
   */
  fitHeight?: boolean
  /** Applied to the outer `<figure>` (sizing/margin utilities). */
  className?: string
  /** Extra classes for the framed box itself. */
  frameClassName?: string
  /** Override or hide (`false`) the caption below the frame. */
  caption?: string | false
  /** Skip lazy-loading for above-the-fold hero slots. */
  priority?: boolean
}

/**
 * A clean, hairline-framed slot for a REAL Zangetsu screenshot.
 *
 * - Loaded images render bright and large with `object-contain` inside a 1px
 *   hairline frame — no overlays, no gradients, no pixel redrawing.
 * - While loading or when the processed `.webp` is missing, a minimal
 *   missing-asset card shows the exact filename expected in
 *   `assets/raw-screenshots/`. It never imitates the app UI.
 */
export function ScreenshotFrame({
  slot,
  fitHeight = false,
  className,
  frameClassName,
  caption,
  priority = false,
}: ScreenshotFrameProps) {
  const [state, setState] = useState<LoadState>('loading')
  const showCaption = caption === undefined ? slot.caption : caption

  return (
    <figure
      className={cn(
        'm-0 flex min-w-0 flex-col',
        fitHeight ? 'h-full max-w-full' : 'w-full',
        className,
      )}
    >
      <div
        style={{ aspectRatio: screenshotAspectRatio(slot) }}
        className={cn(
          'relative overflow-hidden rounded-[1.4rem] border border-ink/10 bg-surface shadow-soft sm:rounded-[1.65rem] dark:border-white/10 dark:bg-[#111113]',
          fitHeight ? 'h-full max-w-full' : 'w-full',
          frameClassName,
        )}
      >
        {/* Missing / loading placeholder — minimal, honest, never fake UI. */}
        {state === 'missing' && (
          <div
            role="img"
            aria-label={`Screenshot slot ${slot.filename}: ${slot.alt}`}
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center sm:gap-2.5 sm:p-5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-[0.7rem] border border-ink/10 bg-canvas text-muted sm:h-10 sm:w-10 dark:border-white/10">
              <ImageIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="max-w-full break-words font-mono text-[11px] font-medium leading-snug text-ink sm:text-xs">
              {slot.filename}
            </span>
            <span className="max-w-[16rem] text-[11px] leading-snug text-faint">
              Add to <span className="font-mono">assets/raw-screenshots/</span> and run{' '}
              <span className="font-mono">npm run screenshots:prep</span>
            </span>
            {fitHeight && (
              <span className="hidden text-[10.5px] font-medium text-faint sm:inline">
                {slot.deviceType === 'desktop' ? 'Desktop' : slot.deviceType === 'tv' ? 'TV' : 'Phone'} ·{' '}
                {slot.recommendedAspect.split(' (')[0]}
              </span>
            )}
          </div>
        )}

        <img
          src={screenshotSrc(slot)}
          alt={slot.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setState('ready')}
          onError={() => setState('missing')}
          className={cn(
            'absolute inset-0 h-full w-full object-contain transition-opacity duration-300',
            state === 'ready' ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
        />
      </div>

      {showCaption && (
        <figcaption className="mt-2.5 px-1 text-center text-[12.5px] font-medium text-faint">
          {showCaption}
        </figcaption>
      )}
    </figure>
  )
}
