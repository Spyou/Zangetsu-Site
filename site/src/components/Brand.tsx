import { Link } from 'react-router-dom'
import { cn } from '../lib/ui'

interface BrandProps {
  className?: string
  to?: string
}

/** Official Zangetsu lockup from the app repo (assets/brand), one file per theme. */
export function Brand({ className, to = '/' }: BrandProps) {
  const size = 'h-5 w-auto min-[360px]:h-7 sm:h-9'
  const content = (
    <span className={cn('inline-flex items-center', className)}>
      <img src="/brand/zangetsu-logo-for-dark.png" alt="" width={650} height={120} className={cn(size, 'hidden dark:block')} />
      <img src="/brand/zangetsu-logo-for-light.png" alt="" width={650} height={120} className={cn(size, 'dark:hidden')} />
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
