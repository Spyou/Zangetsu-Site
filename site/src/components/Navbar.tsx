import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentType,
  type FocusEvent,
  type ReactNode,
  type SVGProps,
} from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  CircleHelp,
  Download,
  GitPullRequest,
  ListChecks,
  Menu,
  ScrollText,
  Smartphone,
  Tv,
  X,
} from 'lucide-react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import { links } from '../config/links'
import { useReleases } from '../hooks/useReleases'
import { btnCompact, cn, externalLinkProps } from '../lib/ui'
import { Brand } from './Brand'
import { AppleIcon, AppleTvIcon, GithubIcon, WindowsIcon } from './BrandIcons'
import { ThemeToggle } from './ThemeToggle'

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>
type MenuKey = 'platforms' | 'resources'

interface PlatformItem {
  name: string
  description: string
  icon: IconComponent
  to: string
  status: string
  wide?: boolean
}

interface ResourceItem {
  name: string
  description: string
  icon: IconComponent
  to: string
  external?: boolean
}

const platformItems: PlatformItem[] = [
  {
    name: 'Android',
    description: 'Phones & tablets · arm64, armv7, universal',
    icon: Smartphone,
    to: '/?platform=android#downloads',
    status: 'Stable',
  },
  {
    name: 'Android TV',
    description: 'Remote-first 10-foot UI with D-pad focus',
    icon: Tv,
    to: '/?platform=android-tv#downloads',
    status: 'TV beta',
  },
  {
    name: 'iOS',
    description: 'iPhone & iPad via Apple TestFlight',
    icon: AppleIcon,
    to: '/?platform=ios#downloads',
    status: 'TestFlight',
  },
  {
    name: 'Apple TV',
    description: 'The living-room beta build',
    icon: AppleTvIcon,
    to: '/?platform=ios#downloads',
    status: 'Beta',
  },
  {
    name: 'Windows',
    description: 'A separate desktop companion on GitHub',
    icon: WindowsIcon,
    to: '/?platform=windows#downloads',
    status: 'Beta',
    wide: true,
  },
]

const resourceItems: ResourceItem[] = [
  {
    name: 'User Guide',
    description: 'Setup, sources, TV controls and troubleshooting.',
    icon: ListChecks,
    to: '/guide',
  },
  {
    name: 'Changelog',
    description: 'What shipped in the latest releases.',
    icon: ScrollText,
    to: '/#changelog',
  },
  {
    name: 'FAQ',
    description: 'Quick answers about APKs, updates and privacy.',
    icon: CircleHelp,
    to: '/#faq',
  },
  {
    name: 'GitHub',
    description: 'Source code, issues and every release.',
    icon: GithubIcon,
    to: links.github.repo,
    external: true,
  },
  {
    name: 'Contributing',
    description: 'Help shape the next version of Zangetsu.',
    icon: GitPullRequest,
    to: links.github.contributing,
    external: true,
  },
]

const navLinkClass =
  'inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium text-muted transition-colors duration-200 hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson xl:px-4'

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState<MenuKey | null>('platforms')
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const { latest } = useReleases()
  const menuId = useId()

  const platformButtonRef = useRef<HTMLButtonElement>(null)
  const resourceButtonRef = useRef<HTMLButtonElement>(null)
  const mobileButtonRef = useRef<HTMLButtonElement>(null)
  // 'hover' menus peek open on pointer enter and close on leave; 'click' menus (touch, keyboard,
  // or a click that pins a hovered menu) stay open until Escape, the backdrop or a route change.
  const openedByRef = useRef<'hover' | 'click' | null>(null)

  // Close every menu whenever the route changes (React's adjust-state-on-prop-change pattern).
  const locationKey = `${location.pathname}${location.hash}${location.search}`
  const [menuLocationKey, setMenuLocationKey] = useState(locationKey)
  if (menuLocationKey !== locationKey) {
    setMenuLocationKey(locationKey)
    setOpenMenu(null)
    setMobileOpen(false)
  }

  // Escape closes desktop menus; backdrop click is handled below.
  useEffect(() => {
    if (!openMenu) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      const trigger = openMenu === 'platforms' ? platformButtonRef.current : resourceButtonRef.current
      openedByRef.current = null
      setOpenMenu(null)
      trigger?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [openMenu])

  // Lock page scroll while the mobile drawer is open.
  useEffect(() => {
    if (!mobileOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        mobileButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const closeMenus = () => {
    openedByRef.current = null
    setOpenMenu(null)
  }

  const toggleMenu = (key: MenuKey) => {
    if (openMenu === key) {
      // A menu that was only peeking open from hover gets pinned by the first click instead of closing.
      if (openedByRef.current === 'hover') {
        openedByRef.current = 'click'
        return
      }
      closeMenus()
      return
    }
    openedByRef.current = 'click'
    setOpenMenu(key)
  }

  // Only pointer devices with real hover peek menus open. Touch devices go straight through onClick,
  // so a tap both opens and closes the menu instead of hover-opening it and closing it again.
  const handleHoverOpen = (key: MenuKey) => {
    if (openMenu === key) return
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    openedByRef.current = 'hover'
    setOpenMenu(key)
  }

  const handleHoverLeave = (key: MenuKey) => {
    if (openedByRef.current !== 'hover') return
    if (openMenu !== key) return
    closeMenus()
  }

  const handleBlurCapture = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      closeMenus()
    }
  }

  return (
    <header className="nav-glass sticky top-0 z-50 border-b border-ink/6 dark:border-white/8">
      <div className="wrap flex h-16 items-center justify-between gap-3 md:h-[72px]">
        <Brand />

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {/* Platforms mega-menu */}
          <div
            className="relative"
            onMouseEnter={() => handleHoverOpen('platforms')}
            onMouseLeave={() => handleHoverLeave('platforms')}
            onBlurCapture={handleBlurCapture}
          >
            <button
              ref={platformButtonRef}
              type="button"
              className={cn(navLinkClass, openMenu === 'platforms' && 'bg-surface text-ink')}
              aria-expanded={openMenu === 'platforms'}
              aria-controls={`${menuId}-platforms`}
              aria-haspopup="true"
              onClick={() => toggleMenu('platforms')}
            >
              Platforms
              <ChevronDown
                className={cn('h-3.5 w-3.5 transition-transform duration-200', openMenu === 'platforms' && 'rotate-180')}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence>
              {openMenu === 'platforms' && (
                <motion.div
                  id={`${menuId}-platforms`}
                  initial={reduceMotion ? false : { opacity: 0, y: -6, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.99 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="fixed left-1/2 top-16 z-50 w-[min(46rem,calc(100vw-2rem))] -translate-x-1/2 pt-3 md:top-[72px]"
                >
                  <div className="grid grid-cols-[1fr_13.5rem] gap-3 rounded-[1.6rem] border border-ink/10 bg-white/95 p-3 shadow-lift backdrop-blur-xl dark:border-white/10 dark:bg-[#111113]/95">
                    <div className="grid grid-cols-2 gap-1">
                      {platformItems.map((item) => (
                        <Link
                          key={item.name}
                          to={item.to}
                          onClick={closeMenus}
                          className={cn(
                            'group flex items-start gap-3 rounded-2xl p-3 transition-colors duration-150 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-crimson',
                            item.wide && 'col-span-2',
                          )}
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors group-hover:border-line-strong">
                            <item.icon className="h-[18px] w-[18px]" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold tracking-[-0.01em] text-ink">{item.name}</span>
                              <span className="rounded-full border border-ink/10 bg-white px-2 py-0.5 text-[10.5px] font-medium text-faint dark:border-white/10 dark:bg-white/[0.05]">
                                {item.status}
                              </span>
                            </span>
                            <span className="mt-0.5 block text-xs leading-relaxed text-muted">{item.description}</span>
                          </span>
                        </Link>
                      ))}
                    </div>

                    <Link
                      to="/#changelog"
                      onClick={closeMenus}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-[1.15rem] bg-ink p-5 text-canvas transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                    >
                      <div>
                        <span className="text-xs font-medium text-canvas/55">Latest release</span>
                        <p className="mt-3 font-display text-[2rem] leading-none">
                          v{latest.version}
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-canvas/70">
                          A new player, comments and a fresh look — see what changed.
                        </p>
                      </div>
                      <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold">
                        Read the changelog
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Resources mega-menu */}
          <div
            className="relative"
            onMouseEnter={() => handleHoverOpen('resources')}
            onMouseLeave={() => handleHoverLeave('resources')}
            onBlurCapture={handleBlurCapture}
          >
            <button
              ref={resourceButtonRef}
              type="button"
              className={cn(navLinkClass, openMenu === 'resources' && 'bg-surface text-ink')}
              aria-expanded={openMenu === 'resources'}
              aria-controls={`${menuId}-resources`}
              aria-haspopup="true"
              onClick={() => toggleMenu('resources')}
            >
              Resources
              <ChevronDown
                className={cn('h-3.5 w-3.5 transition-transform duration-200', openMenu === 'resources' && 'rotate-180')}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence>
              {openMenu === 'resources' && (
                <motion.div
                  id={`${menuId}-resources`}
                  initial={reduceMotion ? false : { opacity: 0, y: -6, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.99 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="fixed left-1/2 top-16 z-50 w-[min(38rem,calc(100vw-2rem))] -translate-x-1/2 pt-3 md:top-[72px]"
                >
                  <div className="rounded-[1.6rem] border border-ink/10 bg-white/95 p-3 shadow-lift backdrop-blur-xl dark:border-white/10 dark:bg-[#111113]/95">
                    <div className="grid grid-cols-2 gap-1">
                      {resourceItems.map((item, index) => {
                        const className = cn(
                          'group flex items-start gap-3 rounded-2xl p-3 transition-colors duration-150 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-crimson',
                          index === resourceItems.length - 1 && 'col-span-2',
                        )
                        const inner = (
                          <>
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink">
                              <item.icon className="h-[18px] w-[18px]" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex items-center gap-1.5 text-sm font-semibold tracking-[-0.01em] text-ink">
                                {item.name}
                                {item.external && (
                                  <ArrowUpRight className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
                                )}
                              </span>
                              <span className="mt-0.5 block text-xs leading-relaxed text-muted">{item.description}</span>
                            </span>
                          </>
                        )
                        return item.external ? (
                          <a
                            key={item.name}
                            href={item.to}
                            {...externalLinkProps}
                            onClick={closeMenus}
                            className={className}
                          >
                            {inner}
                          </a>
                        ) : (
                          <Link key={item.name} to={item.to} onClick={closeMenus} className={className}>
                            {inner}
                          </Link>
                        )
                      })}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-3 rounded-2xl border border-ink/8 bg-surface px-4 py-3 dark:border-white/10">
                      <p className="text-xs text-muted">New here? Start with the setup guide.</p>
                      <Link
                        to="/guide"
                        onClick={closeMenus}
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-accent-ink hover:underline"
                      >
                        Open guide
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/#community" className={navLinkClass}>
            Community
          </Link>
        </nav>

        {/* Right-hand actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Hidden on the smallest screens to keep the bar inside 360px — the same toggle lives in the drawer and footer. */}
          <span className="hidden sm:inline-flex">
            <ThemeToggle className="h-10 w-10" />
          </span>
          <Link
            to="/#downloads"
            className={cn(
              btnCompact,
              'h-10 bg-crimson px-3 text-[13px] text-white hover:bg-crimson-strong min-[360px]:px-3.5 sm:px-5 sm:text-sm',
            )}
          >
            <Download className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            <span className="max-[359px]:sr-only">Download</span>
          </Link>
          <button
            ref={mobileButtonRef}
            type="button"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/12 bg-canvas text-ink transition-colors hover:border-ink/30 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson dark:border-white/12 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls={`${menuId}-mobile`}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Desktop mega-menu backdrop. Portaled to <body> so the header's backdrop-filter can't become
          its containing block (which would collapse the fixed overlay to the height of the bar). */}
      {createPortal(
        <AnimatePresence>
          {openMenu && (
            <motion.button
            type="button"
            tabIndex={-1}
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeMenus}
              className="fixed inset-0 top-16 z-40 hidden cursor-default bg-ink/10 backdrop-blur-[3px] dark:bg-black/45 lg:block md:top-[72px]"
            />
          )}
        </AnimatePresence>,
        document.body,
      )}

      {/* Mobile drawer — portaled for the same reason as the backdrop. */}
      {createPortal(
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
            id={`${menuId}-mobile`}
            initial={reduceMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-ink/8 bg-canvas md:top-[72px] dark:border-white/10 lg:hidden"
          >
            <div className="wrap flex min-h-full flex-col py-5">
              <div className="divide-y divide-line">
                <MobileSection
                  title="Platforms"
                  open={mobileSection === 'platforms'}
                  onToggle={() => setMobileSection((s) => (s === 'platforms' ? null : 'platforms'))}
                >
                  <div className="grid gap-1 pb-3">
                    {platformItems.map((item) => (
                      <Link
                        key={item.name}
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 rounded-2xl px-2 py-2.5 transition-colors hover:bg-surface"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink">
                          <item.icon className="h-[19px] w-[19px]" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2 text-[0.9375rem] font-semibold text-ink">
                            {item.name}
                            <span className="shrink-0 text-[10.5px] font-medium text-faint">
                              {item.status}
                            </span>
                          </span>
                          <span className="block text-xs leading-relaxed text-muted">{item.description}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </MobileSection>

                <MobileSection
                  title="Resources"
                  open={mobileSection === 'resources'}
                  onToggle={() => setMobileSection((s) => (s === 'resources' ? null : 'resources'))}
                >
                  <div className="grid gap-1 pb-3">
                    {resourceItems.map((item) =>
                      item.external ? (
                        <a
                          key={item.name}
                          href={item.to}
                          {...externalLinkProps}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 rounded-2xl px-2 py-2.5 transition-colors hover:bg-surface"
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink">
                            <item.icon className="h-[17px] w-[17px]" />
                          </span>
                          <span className="flex flex-1 items-center justify-between text-[0.9375rem] font-semibold text-ink">
                            {item.name}
                            <ArrowUpRight className="h-4 w-4 text-faint" aria-hidden="true" />
                          </span>
                        </a>
                      ) : (
                        <Link
                          key={item.name}
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 rounded-2xl px-2 py-2.5 transition-colors hover:bg-surface"
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink">
                            <item.icon className="h-[17px] w-[17px]" />
                          </span>
                          <span className="text-[0.9375rem] font-semibold text-ink">{item.name}</span>
                        </Link>
                      ),
                    )}
                  </div>
                </MobileSection>

                <Link
                  to="/#community"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-4 text-base font-semibold text-ink"
                >
                  Community
                  <ArrowUpRight className="h-4 w-4 text-faint" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-auto space-y-3 pt-8">
                <Link
                  to="/#downloads"
                  onClick={() => setMobileOpen(false)}
                  className={cn(btnCompact, 'h-12 w-full bg-crimson text-base text-white hover:bg-crimson-strong')}
                >
                  <Download className="h-[18px] w-[18px]" aria-hidden="true" />
                  Download Zangetsu
                </Link>
                <div className="flex items-center justify-between rounded-2xl border border-line bg-surface px-4 py-2.5">
                  <span className="text-sm font-medium text-muted">Appearance</span>
                  <ThemeToggle showLabel className="border-line-strong bg-canvas" />
                </div>
                <p className="pt-2 text-center text-xs text-faint">
                  Free & open source · GPL-3.0 · v{latest.version}
                </p>
              </div>
            </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </header>
  )
}

interface MobileSectionProps {
  title: string
  open: boolean
  onToggle: () => void
  children: ReactNode
}

function MobileSection({ title, open, onToggle, children }: MobileSectionProps) {
  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 text-base font-semibold text-ink"
      >
        {title}
        <ChevronDown
          className={cn('h-[18px] w-[18px] text-faint transition-transform duration-200', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>
      <div
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  )
}
