import { useId, useRef, useState, type ComponentType, type KeyboardEvent, type SVGProps } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Smartphone, Tv } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getScreenshot, type ScreenshotId } from '../../config/screenshots'
import { cn } from '../../lib/ui'
import { WindowsIcon } from '../BrandIcons'
import { Reveal } from '../Reveal'
import { ScreenshotFrame } from '../ScreenshotFrame'

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

interface Surface {
  id: string
  tab: string
  icon: IconComponent
  title: string
  accent: string
  description: string
  bullets: string[]
  ctas: Array<{ label: string; to: string }>
  /** Leave empty until a real capture exists: the stage then shows the platform icon. */
  screenshots: ScreenshotId[]
}

const surfaces: Surface[] = [
  {
    id: 'mobile',
    tab: 'Mobile',
    icon: Smartphone,
    title: 'Made for your pocket.',
    accent: 'Android, iPhone and iPad.',
    description:
      'A clean home feed, a player that gets out of the way and downloads that keep going after you lock the screen.',
    bullets: ['Pinch to zoom, swipe to seek', 'Background downloads', 'iOS beta on TestFlight'],
    ctas: [
      { label: 'Get the Android APK', to: '/?platform=android#downloads' },
      { label: 'Join the iOS beta', to: '/?platform=ios#downloads' },
    ],
    screenshots: ['surface-android-phone', 'mobile-overview', 'mobile-search', 'mobile-manga', 'mobile-novels'],
  },
  {
    id: 'tv',
    tab: 'TV',
    icon: Tv,
    title: 'Ten feet away, zero friction.',
    accent: 'Android TV and Apple TV.',
    description:
      'A proper 10-foot interface built around the remote. On Android TV, hold OK for a quick menu and scan a QR code to sign in to your trackers.',
    bullets: ['Remote-first', 'Hold OK for quick actions', 'QR login for AniList, MAL & Simkl'],
    ctas: [
      { label: 'Get the Android TV build', to: '/?platform=android-tv#downloads' },
      { label: 'Get the Apple TV beta', to: '/?platform=ios#downloads' },
    ],
    screenshots: ['surface-android-tv'],
  },
  {
    id: 'windows',
    tab: 'Windows',
    icon: WindowsIcon,
    title: 'The big screen on your desk.',
    accent: 'A separate community beta.',
    description:
      'Zangetsu for Windows is its own project, built for keyboard and mouse, with a wide library view and synced trackers in a native desktop window.',
    bullets: ['Keyboard & mouse first', 'Installer or portable ZIP', 'Separate Spyou/Zangetsu-Desktop repo'],
    ctas: [{ label: 'Get the Windows beta', to: '/?platform=windows#downloads' }],
    screenshots: [],
  },
]

export function Surfaces() {
  const [activeId, setActiveId] = useState(surfaces[0].id)
  const baseId = useId()
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const reduceMotion = useReducedMotion()
  const active = surfaces.find((surface) => surface.id === activeId) ?? surfaces[0]
  const activeIndex = surfaces.findIndex((surface) => surface.id === active.id)
  const activeSlots = active.screenshots.map(getScreenshot)

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next = activeIndex
    if (event.key === 'ArrowRight') next = (activeIndex + 1) % surfaces.length
    else if (event.key === 'ArrowLeft') next = (activeIndex - 1 + surfaces.length) % surfaces.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = surfaces.length - 1
    else return
    event.preventDefault()
    setActiveId(surfaces[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="surfaces" aria-labelledby="surfaces-title" className="relative py-14 md:py-28">
      <div className="wrap">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Every surface</span>
          <h2 id="surfaces-title" className="section-title mt-3.5 text-ink">
            One library, three ways to watch.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-muted">
            From the phone in your hand to the TV on the wall — each build is tuned for the screen
            it lives on, not squeezed into it.
          </p>
        </Reveal>

        <Reveal className="mt-10 md:mt-12" delay={80}>
          {/* Tab list */}
          <div className="flex justify-center">
            <div
              role="tablist"
              aria-label="Zangetsu surfaces"
              onKeyDown={onKeyDown}
              className="no-scrollbar flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-ink/12 bg-white p-1 shadow-[0_1px_2px_rgba(9,9,11,0.04)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none"
            >
              {surfaces.map((surface, index) => {
                const selected = surface.id === active.id
                return (
                  <button
                    key={surface.id}
                    ref={(node) => {
                      tabRefs.current[index] = node
                    }}
                    id={`${baseId}-tab-${surface.id}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(surface.id)}
                    className={cn(
                      'relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[13.5px] font-medium tracking-[-0.012em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson sm:px-5',
                      selected ? 'text-canvas' : 'text-muted hover:text-ink',
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId={`${baseId}-tab-pill`}
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34, mass: 0.7 }
                        }
                        className="absolute inset-0 rounded-full bg-ink"
                        aria-hidden="true"
                      />
                    )}
                    <surface.icon
                      className={cn(
                        'relative z-10 h-4 w-4',
                        selected ? 'text-crimson' : 'text-muted',
                      )}
                      aria-hidden="true"
                    />
                    <span className="relative z-10">
                      {surface.tab}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Panel */}
          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active.id}`}
            tabIndex={0}
            className="mt-7 rounded-[1.75rem] border border-ink/10 stage-bg p-2.5 shadow-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson sm:p-4 md:mt-8 md:rounded-[2.25rem] dark:border-white/10"
          >
            {/* Panel header */}
            <div className="flex flex-col gap-2 px-3 pb-3 pt-4 sm:gap-5 sm:px-4 sm:pb-5 sm:pt-5 md:flex-row md:items-end md:justify-between md:gap-8 md:px-7 md:pb-6 md:pt-7">
              <div className="min-w-0 max-w-2xl">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/80 px-3 py-1 text-xs font-medium text-ink dark:border-white/10 dark:bg-white/[0.06]">
                        <active.icon className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                        {active.tab}
                      </span>
                      <span className="text-[13.5px] font-medium text-muted">{active.accent}</span>
                    </div>
                    <h3 className="section-title-sm mt-3.5 text-ink">{active.title}</h3>
                    <p className="mt-2.5 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
                      {active.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex shrink-0 flex-col gap-3 md:items-end">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.ul
                    key={`${active.id}-chips`}
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="hidden flex-wrap gap-1.5 sm:flex"
                  >
                    {active.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="rounded-full border border-ink/10 bg-white/70 px-3 py-1.5 text-xs font-medium text-muted dark:border-white/10 dark:bg-white/[0.05]"
                      >
                        {bullet}
                      </li>
                    ))}
                  </motion.ul>
                </AnimatePresence>
                <div className="flex flex-wrap gap-x-5 sm:gap-y-2">
                  {active.ctas.map((cta) => (
                    <Link
                      key={cta.to}
                      to={cta.to}
                      className="group inline-flex min-h-11 items-center gap-1.5 text-sm sm:min-h-0 font-medium text-ink transition-colors hover:text-accent-ink"
                    >
                      {cta.label}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Real screenshot slot */}
            <div className="relative overflow-hidden rounded-[1.35rem] border border-ink/8 bg-white/80 md:rounded-[1.8rem] dark:border-white/10 dark:bg-[#0d0d0f]">
              <div
                aria-hidden="true"
                className="dot-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_78%)]"
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  initial={reduceMotion ? false : { opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, x: -18 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex min-h-[300px] items-center justify-center px-4 py-6 sm:px-8 sm:py-8"
                >
                  {activeSlots.length > 1 ? (
                    <ul
                      tabIndex={0}
                      aria-label={`${active.tab} screenshots`}
                      className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:w-full lg:grid-cols-5 lg:overflow-visible lg:px-0"
                    >
                      {activeSlots.map((slot, index) => (
                        <Reveal key={slot.id} as="li" delay={index * 90} className="w-[220px] shrink-0 snap-center lg:w-auto">
                          <ScreenshotFrame slot={slot} className="transition-transform duration-500 ease-out hover:-translate-y-2" />
                        </Reveal>
                      ))}
                    </ul>
                  ) : activeSlots.length === 1 ? (
                    <ScreenshotFrame slot={activeSlots[0]} caption={false} className="max-w-[820px]" />
                  ) : (
                    <span className="flex h-28 w-28 items-center justify-center rounded-[1.9rem] border border-ink/10 bg-white text-ink shadow-soft dark:border-white/10 dark:bg-[#111113]">
                      <active.icon className="h-12 w-12" aria-hidden="true" />
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
