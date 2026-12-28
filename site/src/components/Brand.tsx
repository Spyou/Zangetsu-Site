import { Link } from 'react-router-dom'
import { cn } from '../lib/ui'

interface BrandProps {
  className?: string
  markOnly?: boolean
  to?: string
}

/**
 * Zangetsu lockup: the real crescent mark plus a crisp, theme-aware wordmark.
 * The cross is rendered as a tinted dagger so it stays legible in both themes.
 */
export function Brand({ className, markOnly = false, to = '/' }: BrandProps) {
  const content = (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <img
        src="/brand/zangetsu-mark.png"
        alt=""
        width={36}
        height={36}
        className="h-8 w-8 rounded-[10px] object-cover ring-1 ring-white/10 sm:h-9 sm:w-9"
        aria-hidden="true"
      />
      {!markOnly && (
        <span className="translate-y-[-0.02em] text-[1.2rem] font-bold leading-none tracking-[-0.04em] text-ink sm:text-[1.3rem]">
          ZANGE<span className="mx-[0.02em] inline-block font-bold text-crimson">†</span>SU
        </span>
      )}
    </span>
  )

  if (!to) return content

  return (
    <Link
      to={to}
      aria-label="Zangetsu — home"
      className="inline-flex shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
    >
      {content}
    </Link>
  )
}

/** Japanese wordmark used as a quiet secondary signature. */
export function KanjiMark({ className }: { className?: string }) {
  return (
    <span lang="ja" className={cn('font-serif text-lg tracking-[0.2em] text-faint', className)}>
      斬月
    </span>
  )
}
