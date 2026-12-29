import { ArrowLeft, Compass, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { btnPrimary, btnSecondary, cn } from '../lib/ui'
import { KanjiMark } from '../components/Brand'

export function NotFoundPage() {
  useDocumentTitle(
    'Page not found — Zangetsu',
    'The page you were looking for does not exist. Head back to zangetsu.online to download Zangetsu or read the install guide.',
  )

  return (
    <div className="relative overflow-hidden py-20 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(58%_58%_at_50%_0%,rgba(220,38,38,0.11),rgba(220,38,38,0.04)_46%,transparent_76%)] dark:bg-[radial-gradient(58%_56%_at_50%_0%,rgba(220,38,38,0.2),rgba(220,38,38,0.06)_46%,transparent_76%)]"
      />
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="font-display text-[clamp(5.5rem,16vw,9.5rem)] leading-none text-ink">
              4<span className="text-crimson">0</span>4
            </span>
            <KanjiMark className="hidden text-2xl sm:inline" />
          </div>
          <span className="eyebrow mt-5">Lost in the mist</span>
          <h1 className="section-title-sm mt-3 text-ink">
            This page slipped into the night.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-[1.0625rem] leading-relaxed text-muted">
            The link may be old, or the page may have moved. Everything worth finding is one tap away
            from the home page.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/" className={cn(btnPrimary, 'px-6')}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to home
            </Link>
            <Link to="/?platform=android#downloads" className={btnSecondary}>
              <Download className="h-[18px] w-[18px]" aria-hidden="true" />
              Downloads
            </Link>
            <Link to="/guide" className={btnSecondary}>
              <Compass className="h-[18px] w-[18px]" aria-hidden="true" />
              Setup guide
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
