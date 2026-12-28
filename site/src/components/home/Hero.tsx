import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, BookOpen, Download, Tv } from 'lucide-react'
import { Link } from 'react-router-dom'
import { links } from '../../config/links'
import { useReleases } from '../../hooks/useReleases'
import { btnPrimary, btnSecondary, externalLinkProps } from '../../lib/ui'
import { AppleIcon, AppleTvIcon, AndroidIcon, GithubIcon, WindowsIcon } from '../BrandIcons'
import { ScreenshotFrame } from '../ScreenshotFrame'
import { getScreenshot } from '../../config/screenshots'

const heroPhone = getScreenshot('hero-phone-home')
const heroTv = getScreenshot('hero-tv-home')

const platforms = [
  { label: 'Android 5.0+', icon: AndroidIcon },
  { label: 'Android TV', icon: Tv },
  { label: 'iOS', icon: AppleIcon },
  { label: 'Apple TV', icon: AppleTvIcon },
  { label: 'Windows', icon: WindowsIcon, badge: 'Beta' },
]

export function Hero() {
  const { latest } = useReleases()
  const reduceMotion = useReducedMotion()

  const fadeUp = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
  })

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-16">
      {/* Full-bleed aura, the way antigravity.google opens: one soft wash of colour behind the headline,
          fading into the white canvas before the product frame begins. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] bg-[radial-gradient(62%_58%_at_50%_0%,rgba(220,38,38,0.11),rgba(220,38,38,0.04)_46%,transparent_76%)] dark:bg-[radial-gradient(60%_56%_at_50%_0%,rgba(220,38,38,0.2),rgba(220,38,38,0.06)_46%,transparent_76%)]"
      />
      {/* Halftone corners for a little texture, kept faint so the type stays the hero. */}
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute -top-10 right-[-6rem] -z-10 hidden h-[420px] w-[520px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_68%)] lg:block"
      />
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute -top-16 left-[-8rem] -z-10 hidden h-[380px] w-[460px] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_68%)] lg:block"
      />

      <div className="wrap">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          {/* Release announcement pill */}
          <motion.div {...fadeUp(0)}>
            <Link
              to="/#changelog"
              className="group inline-flex max-w-full items-center gap-2 rounded-full border border-ink/10 bg-white/75 py-2 pl-3.5 pr-4 text-[13px] font-medium text-ink backdrop-blur-md transition-colors hover:border-ink/25 hover:bg-white dark:border-white/12 dark:bg-white/[0.05] dark:hover:border-white/25 dark:hover:bg-white/[0.09]"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-crimson" />
              </span>
              <span className="truncate">
                Zangetsu <span className="font-semibold">v{latest.version}</span> is out
              </span>
              <span className="hidden h-3.5 w-px bg-ink/12 xs:block dark:bg-white/15" aria-hidden="true" />
              <span className="inline-flex items-center gap-0.5 text-muted transition-colors group-hover:text-ink">
                <span className="hidden xs:inline">Read changelog</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </motion.div>

          {/* Display headline */}
          <motion.h1 id="hero-title" className="hero-title mt-7 max-w-[15ch] text-ink md:mt-8" {...fadeUp(0.06)}>
            <span className="block">Everything you watch</span>
            <span className="block">&amp; read, in one place.</span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-[36rem] text-balance text-[1.0625rem] leading-[1.55] text-muted md:mt-7 md:text-[1.1875rem]"
            {...fadeUp(0.12)}
          >
            Anime, movies, TV, manga &amp; light novels — with your lists, progress and downloads in sync.
            Free, open source, and zero ads.
          </motion.p>

          {/* Calls to action: filled pill, outlined pill, and a quiet arrow link. */}
          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5 md:mt-9"
            {...fadeUp(0.18)}
          >
            <a href="#downloads" className={btnPrimary}>
              Download latest
              <Download className="h-[17px] w-[17px]" strokeWidth={2.1} aria-hidden="true" />
            </a>
            <Link to="/guide" className={btnSecondary}>
              <BookOpen className="h-[17px] w-[17px]" strokeWidth={1.9} aria-hidden="true" />
              Setup guide
            </Link>
            <a
              href={links.github.repo}
              {...externalLinkProps}
              className="inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-[0.9375rem] font-medium tracking-[-0.01em] text-ink transition-colors hover:bg-surface dark:hover:bg-white/[0.06]"
            >
              <GithubIcon className="h-[17px] w-[17px]" />
              View on GitHub
              <ArrowUpRight className="h-4 w-4 text-faint" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Platform strip */}
          <motion.ul
            aria-label="Supported platforms"
            className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 md:mt-9"
            {...fadeUp(0.24)}
          >
            {platforms.map((platform) => (
              <li
                key={platform.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/65 px-3 py-1.5 text-[12.5px] font-medium text-muted backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.04]"
              >
                <platform.icon className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
                {platform.label}
                {platform.badge && (
                  <span className="ml-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-faint">
                    {platform.badge}
                  </span>
                )}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Hero Showcase — real screenshots, no synthetic device art */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 26, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-10 max-w-[80rem] md:mt-14"
        >
          <div className="relative overflow-hidden rounded-[1.75rem] border border-ink/10 stage-bg p-4 shadow-soft sm:p-5 md:rounded-[2.5rem] md:p-7 dark:border-white/10">
            <div
              aria-hidden="true"
              className="dot-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_18%,transparent_76%)]"
            />
            <div className="relative grid items-center gap-5 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] sm:gap-6 md:gap-8">
              <ScreenshotFrame
                slot={heroPhone}
                priority
                className="mx-auto w-full max-w-[220px] sm:max-w-none"
              />
              <ScreenshotFrame slot={heroTv} priority className="w-full" />
            </div>
          </div>
          <p className="mt-4 text-center text-[13px] font-normal text-faint">
            Real screens from the app — one library, every screen.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
