import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { links } from '../../config/links'
import type { ReleaseInfo } from '../../config/releases'
import { useReleases } from '../../hooks/useReleases'
import { formatReleaseDate } from '../../lib/time'
import { cn, externalLinkProps } from '../../lib/ui'
import { Reveal } from '../Reveal'

function releaseKind(release: ReleaseInfo, index: number): string {
  if (index === 0) return 'Latest stable'
  if (/\d+\.\d+\.\d+\.\d+/.test(release.version)) return 'Hotfix'
  return 'Release'
}

function ReleaseCard({ release, index }: { release: ReleaseInfo; index: number }) {
  const inverted = index === 0
  return (
    <article
      className={cn(
        'flex snap-start flex-col rounded-[1.65rem] border p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 sm:p-7 xl:h-full',
        inverted
          ? 'border-transparent bg-ink text-canvas shadow-[0_30px_70px_-42px_rgba(9,9,11,0.55)] dark:shadow-[0_30px_70px_-46px_rgba(255,255,255,0.35)]'
          : 'border-ink/8 bg-surface text-ink hover:border-ink/20 dark:border-white/10 dark:hover:border-white/25',
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium',
            inverted
              ? 'bg-crimson text-white'
              : 'border border-ink/10 bg-white/70 text-muted dark:border-white/10 dark:bg-white/[0.05]',
          )}
        >
          {inverted && <Sparkles className="h-3 w-3" aria-hidden="true" />}
          {releaseKind(release, index)}
        </span>
        <time
          dateTime={release.publishedAt}
          className={cn('text-xs font-medium', inverted ? 'text-canvas/55' : 'text-faint')}
        >
          {formatReleaseDate(release.publishedAt)}
        </time>
      </div>

      <p className={cn('mt-6 font-mono text-xs font-medium', inverted ? 'text-canvas/55' : 'text-faint')}>
        {release.tag}
      </p>
      <h3 className="mt-1.5 text-[1.45rem] font-medium leading-[1.15] tracking-[-0.028em]">{release.name}</h3>
      <p
        className={cn(
          'mt-2.5 line-clamp-4 text-[0.9375rem] leading-relaxed',
          inverted ? 'text-canvas/70' : 'text-muted',
        )}
      >
        {release.summary || 'See the full release notes on GitHub for everything that changed.'}
      </p>

      {release.highlights.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {release.highlights.map((highlight) => (
            <li
              key={highlight}
              className={cn(
                'rounded-full border px-2.5 py-1 text-[11.5px] font-medium',
                inverted
                  ? 'border-canvas/15 bg-canvas/[0.06] text-canvas/80'
                  : 'border-ink/10 bg-white/70 text-muted dark:border-white/10 dark:bg-white/[0.05]',
              )}
            >
              {highlight}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-8 flex flex-1 items-end pt-1">
        <div
          className={cn(
            'flex w-full items-center justify-between gap-3 border-t pt-5',
            inverted ? 'border-canvas/12' : 'border-line',
          )}
        >
        <a
          href={release.htmlUrl}
          {...externalLinkProps}
          className="group inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:underline hover:underline-offset-4"
        >
          Release notes
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
        <a
          href={release.assets.length > 0 ? release.htmlUrl : links.github.latestRelease}
          {...externalLinkProps}
          className={cn(
            'text-xs font-medium transition-colors',
            inverted ? 'text-canvas/60 hover:text-canvas' : 'text-faint hover:text-ink',
          )}
        >
          {release.assets.length > 0 ? `${release.assets.length} files` : 'Downloads'}
        </a>
        </div>
      </div>
    </article>
  )
}

export function Changelog() {
  const { releases, source } = useReleases()
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(true)

  const updateArrows = useCallback(() => {
    const node = scrollerRef.current
    if (!node) return
    const max = node.scrollWidth - node.clientWidth
    setCanLeft(node.scrollLeft > 8)
    setCanRight(node.scrollLeft < max - 8)
  }, [])

  useEffect(() => {
    const node = scrollerRef.current
    if (!node) return
    updateArrows()
    node.addEventListener('scroll', updateArrows, { passive: true })
    window.addEventListener('resize', updateArrows)
    return () => {
      node.removeEventListener('scroll', updateArrows)
      window.removeEventListener('resize', updateArrows)
    }
  }, [updateArrows, releases.length])

  const scrollByCard = (direction: 1 | -1) => {
    const node = scrollerRef.current
    if (!node) return
    const card = node.querySelector('article')
    const amount = card ? card.getBoundingClientRect().width + 20 : node.clientWidth * 0.8
    node.scrollBy({ left: amount * direction, behavior: 'smooth' })
  }

  return (
    <section id="changelog" aria-labelledby="changelog-title" className="relative py-14 md:py-28">
      <div className="wrap">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">Changelog</span>
            <h2 id="changelog-title" className="section-title mt-3.5 text-ink">
              Fresh out of the forge.
            </h2>
            <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-muted">
              Zangetsu ships often. Here&apos;s what landed in the last few stable releases — full
              notes and every beta live on GitHub.
              {source === 'fallback' && (
                <span className="mt-1 block text-xs text-faint">
                  Showing the last known releases; links open GitHub for the latest.
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canLeft}
              aria-label="Scroll to newer releases"
              className="hidden h-11 w-11 items-center sm:inline-flex justify-center rounded-full border border-ink/12 bg-white text-ink transition-colors hover:border-ink/30 hover:bg-surface disabled:opacity-35 dark:border-white/12 dark:bg-white/[0.05] xl:hidden"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canRight}
              aria-label="Scroll to older releases"
              className="hidden h-11 w-11 items-center sm:inline-flex justify-center rounded-full border border-ink/12 bg-white text-ink transition-colors hover:border-ink/30 hover:bg-surface disabled:opacity-35 dark:border-white/12 dark:bg-white/[0.05] xl:hidden"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={links.github.releases}
              {...externalLinkProps}
              className="group inline-flex sm:ml-1 h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-canvas transition-opacity hover:opacity-85"
            >
              All releases
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        <Reveal className="mt-9 md:mt-12" delay={70}>
          <div
            ref={scrollerRef}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 md:scroll-px-8 pb-3 pt-1 md:-mx-8 md:px-8 md:gap-5 xl:mx-0 xl:grid xl:grid-cols-4 xl:overflow-visible xl:px-0 xl:pb-0"
          >
            {releases.slice(0, 4).map((release, index) => (
              <div key={release.tag} className="w-[82vw] max-w-[360px] shrink-0 snap-start sm:w-[360px] xl:w-auto xl:max-w-none">
                <ReleaseCard release={release} index={index} />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
