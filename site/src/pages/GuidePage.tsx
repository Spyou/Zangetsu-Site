import { useEffect, useState, type ComponentType, type ReactNode, type SVGProps } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  Copy,
  Download,
  EyeOff,
  Info,
  Languages,
  Layers,
  ListChecks,
  MessagesSquare,
  MonitorPlay,
  Play,
  QrCode,
  RefreshCw,
  Rocket,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TriangleAlert,
  Tv,
  Wrench,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { links } from '../config/links'
import {
  repositories,
  repositoryDisclaimer,
  sourceEcosystems,
  type RepositoryEntry,
} from '../config/repositories'
import { getScreenshot } from '../config/screenshots'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { btnPrimary, btnSecondary, cn, externalLinkProps } from '../lib/ui'
import { Reveal } from '../components/Reveal'
import { ScreenshotFrame } from '../components/ScreenshotFrame'

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

/* -------------------------------------------------------------------------- */
/*                             Sections & navigation                          */
/* -------------------------------------------------------------------------- */

interface GuideSectionMeta {
  id: string
  label: string
  short: string
  icon: IconComponent
}

const guideSections: GuideSectionMeta[] = [
  { id: 'quick-start', label: 'Quick start', short: 'Start', icon: Rocket },
  { id: 'install', label: 'Download & install', short: 'Install', icon: Download },
  { id: 'sources', label: 'Repositories & sources', short: 'Sources', icon: Layers },
  { id: 'android-tv', label: 'Android TV & controls', short: 'TV', icon: Tv },
  { id: 'troubleshooting', label: 'Playback troubleshooting', short: 'Fixes', icon: Wrench },
  { id: 'features', label: 'Features & tips', short: 'Tips', icon: Sparkles },
]

const sourcesScreenshot = getScreenshot('feature-sources')

/* -------------------------------------------------------------------------- */
/*                              Layout primitives                             */
/* -------------------------------------------------------------------------- */

const cardBase = 'rounded-[1.6rem] border border-ink/8 bg-surface dark:border-white/10'
const sectionAnchor = 'scroll-mt-32 md:scroll-mt-36'

function SectionHeader({
  index,
  kicker,
  title,
  titleId,
  icon: Icon,
  children,
}: {
  index: string
  kicker: string
  title: string
  titleId: string
  icon: IconComponent
  children?: ReactNode
}) {
  return (
    <Reveal>
      <div className="flex items-center gap-2.5">
        <span className="font-mono text-xs font-medium text-faint">{index}</span>
        <span className="h-px w-5 bg-line-strong" aria-hidden="true" />
        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-ink">
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {kicker}
        </span>
      </div>
      <h2 id={titleId} className="mt-3.5 max-w-2xl font-display text-[1.85rem] text-ink sm:text-[2.35rem]">
        {title}
      </h2>
      {children && (
        <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-muted">{children}</p>
      )}
    </Reveal>
  )
}

function Callout({
  tone = 'info',
  title,
  icon: Icon,
  children,
}: {
  tone?: 'info' | 'warn' | 'accent'
  title: string
  icon: IconComponent
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        'rounded-[1.5rem] border p-5 sm:p-6',
        tone === 'warn'
          ? 'border-crimson/25 bg-crimson/[0.04] dark:border-crimson/35 dark:bg-crimson/[0.09]'
          : tone === 'accent'
            ? 'border-ink/10 bg-ink text-canvas dark:border-white/15'
            : 'border-ink/8 bg-surface dark:border-white/10',
      )}
    >
      <div className="flex items-start gap-3.5">
        <span
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.8rem]',
            tone === 'warn'
              ? 'bg-crimson/10 text-crimson dark:bg-crimson/20 dark:text-[#f87171]'
              : tone === 'accent'
                ? 'bg-white/10 text-[#f87171]'
                : 'border border-ink/8 bg-white text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white',
          )}
        >
          <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h3
            className={cn(
              'text-[1.05rem] font-medium leading-snug tracking-[-0.02em]',
              tone === 'accent' ? 'text-canvas' : 'text-ink',
            )}
          >
            {title}
          </h3>
          <div
            className={cn(
              'mt-2 space-y-2.5 text-[0.9375rem] leading-relaxed',
              tone === 'accent' ? 'text-canvas/70' : 'text-muted',
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

function DesktopToc({ activeId }: { activeId: string }) {
  return (
    <nav aria-label="Guide table of contents" className="sticky top-28">
      <p className="px-3 text-[13px] font-medium text-faint">On this page</p>
      <ul className="mt-3 space-y-1">
        {guideSections.map((section, index) => {
          const active = section.id === activeId
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={active ? 'location' : undefined}
                className={cn(
                  'group flex items-center gap-2.5 rounded-full px-3 py-2.5 text-[13.5px] font-medium transition-colors duration-200',
                  active
                    ? 'bg-ink text-canvas'
                    : 'text-muted hover:bg-surface hover:text-ink dark:hover:bg-white/[0.06]',
                )}
              >
                <section.icon
                  className={cn(
                    'h-4 w-4 shrink-0',
                    active ? 'text-[#f87171]' : 'text-faint group-hover:text-ink',
                  )}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1 truncate">{section.label}</span>
                <span
                  className={cn(
                    'font-mono text-[10.5px]',
                    active ? 'text-canvas/50' : 'text-faint',
                  )}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
              </a>
            </li>
          )
        })}
      </ul>

      <div className="mt-7 rounded-[1.35rem] border border-ink/8 bg-surface p-4 dark:border-white/10">
        <p className="text-[13px] font-medium text-ink">Still stuck?</p>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
          Ask in the community Discord — setup questions usually get answered fast.
        </p>
        <a
          href={links.community.discord}
          {...externalLinkProps}
          className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-accent-ink hover:underline"
        >
          Join the Discord
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </nav>
  )
}

function MobileJumpNav({ activeId }: { activeId: string }) {
  return (
    <div className="nav-glass sticky top-16 z-30 border-y border-line md:top-[72px] lg:hidden">
      <div className="wrap">
        <nav
          aria-label="Guide sections"
          className="no-scrollbar flex items-center gap-1 overflow-x-auto py-2.5"
        >
          <span className="mr-1.5 hidden shrink-0 text-[13px] font-medium text-faint xs:inline">
            On this page
          </span>
          {guideSections.map((section) => {
            const active = section.id === activeId
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={active ? 'location' : undefined}
                className={cn(
                  'inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-colors',
                  active
                    ? 'bg-ink text-canvas'
                    : 'text-muted hover:bg-surface hover:text-ink dark:hover:bg-white/[0.06]',
                )}
              >
                <section.icon
                  className={cn('h-3.5 w-3.5', active ? 'text-[#f87171]' : 'text-faint')}
                  aria-hidden="true"
                />
                {section.short}
              </a>
            )
          })}
        </nav>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*                            Section 2 — downloads                           */
/* -------------------------------------------------------------------------- */

const builds = [
  {
    build: 'arm64-v8a',
    bestFor: 'Almost all modern Android phones',
    notes: 'Recommended default.',
  },
  {
    build: 'armeabi-v7a',
    bestFor: 'Older 32-bit devices',
    notes: 'For devices that still run 32-bit Android.',
  },
  {
    build: 'universal',
    bestFor: 'Any Android device',
    notes: 'Larger file — use if unsure, or if another build fails to install or crashes on launch.',
  },
  {
    build: 'TV',
    bestFor: 'Android TV boxes & sticks',
    notes: 'Dedicated build — always use this for TV.',
  },
  {
    build: 'iOS / Apple TV',
    bestFor: 'iPhone, iPad & Apple TV',
    notes: 'No APK — install via TestFlight beta or a signed .ipa (an Apple TV build is also available).',
  },
]

function DownloadsSectionContent() {
  return (
    <>
      <div className={cn(cardBase, 'mt-8 overflow-hidden')}>
        <div className="overflow-x-auto">
          <table className="stack-table w-full border sm:min-w-[640px]-collapse text-left">
            <caption className="sr-only">
              Zangetsu builds and which device each one is for
            </caption>
            <thead>
              <tr className="border-b border-ink/8 dark:border-white/10">
                <th scope="col" className="px-5 py-3.5 text-[12.5px] font-medium text-faint sm:px-6">
                  Build
                </th>
                <th scope="col" className="px-5 py-3.5 text-[12.5px] font-medium text-faint sm:px-6">
                  Best for
                </th>
                <th scope="col" className="px-5 py-3.5 text-[12.5px] font-medium text-faint sm:px-6">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/6 dark:divide-white/8">
              {builds.map((row) => (
                <tr key={row.build} className="align-top">
                  <th scope="row" className="whitespace-nowrap px-5 py-4 sm:px-6">
                    <span className="inline-flex rounded-full border border-ink/10 bg-white px-2.5 py-1 font-mono text-[12px] font-medium text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
                      {row.build}
                    </span>
                  </th>
                  <td className="px-5 py-4 text-[0.9375rem] font-medium text-ink sm:px-6">{row.bestFor}</td>
                  <td className="px-5 py-4 text-[0.875rem] leading-relaxed text-muted sm:px-6">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Reveal className={cn(cardBase, 'p-5 sm:p-6')}>
          <p className="flex items-center gap-2 text-[13px] font-medium text-accent-ink">
            <Smartphone className="h-4 w-4" aria-hidden="true" />
            Android sideloading
          </p>
          <h3 className="mt-2 text-[1.15rem] font-medium tracking-[-0.02em] text-ink">
            Installing the APK takes about a minute
          </h3>
          <ol className="mt-4 space-y-3">
            {[
              'Download the APK from GitHub Releases (link below) and open it.',
              'When Android asks, allow “Install unknown apps” for the browser or file manager you opened it from.',
              'Tap Install, then open Zangetsu.',
            ].map((step, index) => (
              <li key={step} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-muted">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[0.45rem] border border-ink/10 bg-white font-mono text-[10.5px] font-medium text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
                  {index + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex items-start gap-2.5 rounded-[1rem] border border-ink/8 bg-white px-3.5 py-3 text-[13px] leading-relaxed text-muted dark:border-white/10 dark:bg-white/[0.04]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-faint" aria-hidden="true" />
            <p>
              Install failed or the app crashes on launch? That usually means the wrong architecture —
              switch to{' '}
              <span className="font-mono text-[0.9em] font-medium text-ink">universal</span>.
            </p>
          </div>
        </Reveal>

        <Reveal className={cn(cardBase, 'flex flex-col p-5 sm:p-6')} delay={70}>
          <p className="flex items-center gap-2 text-[13px] font-medium text-accent-ink">
            <MonitorPlay className="h-4 w-4" aria-hidden="true" />
            iPhone, iPad & Apple TV
          </p>
          <h3 className="mt-2 text-[1.15rem] font-medium tracking-[-0.02em] text-ink">
            There is no iOS APK
          </h3>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
            iOS and Apple TV builds are distributed through TestFlight or as a signed{' '}
            <span className="font-mono text-[0.9em] font-medium text-ink">.ipa</span>. The Apple TV
            build is also available alongside the iOS beta.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href={links.platforms.testflight} {...externalLinkProps} className={btnPrimary}>
              Join the TestFlight beta
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={links.github.releases} {...externalLinkProps} className={btnSecondary}>
              GitHub Releases
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-4 text-[12.5px] leading-relaxed text-faint">
            Only install builds published on the official GitHub Releases page. Zangetsu is not on
            Google Play.
          </p>
        </Reveal>
      </div>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/*                             Section 3 — sources                            */
/* -------------------------------------------------------------------------- */

function RepoUrl({ repo }: { repo: RepositoryEntry }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(repo.url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard blocked: show the URL selected so it can still be copied by hand.
      window.prompt('Copy this repository URL', repo.url)
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      title={repo.url}
      aria-label={`Copy the ${repo.name} repository URL`}
      className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-3.5 text-[12px] font-medium text-canvas transition-opacity hover:opacity-85"
    >
      {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy URL'}</span>
    </button>
  )
}

function SourcesSectionContent() {
  return (
    <>
      {/* Exact menu path */}
      <Reveal className={cn(cardBase, 'mt-8 p-5 sm:p-6')}>
        <p className="text-[13px] font-medium text-faint">The exact menu path</p>
        <ol className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-2.5">
          {['Settings', 'Sources', 'Manage sources', 'Pick an ecosystem', 'Add repository', 'Paste the URL', 'Install sources'].map(
            (step, index) => (
              <li key={step} className="flex items-center gap-2">
                <span
                  className={cn(
                    'inline-flex items-center rounded-full px-3 py-1.5 text-[12.5px] font-medium',
                    index === 0 || index === 1
                      ? 'bg-ink text-canvas'
                      : 'border border-ink/10 bg-white text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white',
                  )}
                >
                  {step}
                </span>
                {index < 6 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-faint" aria-hidden="true" />}
              </li>
            ),
          )}
        </ol>
      </Reveal>

      {/* Supported ecosystems */}
      <div className="mt-8">
        <h3 className="text-[1.15rem] font-medium tracking-[-0.02em] text-ink">Supported ecosystems</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {sourceEcosystems.map((ecosystem) => (
            <article key={ecosystem.id} className={cn(cardBase, 'flex items-start gap-3.5 p-4')}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[0.85rem] border border-ink/8 bg-white">
                <img
                  src={ecosystem.logo}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    'h-full w-full object-contain',
                    // Our icon has its own dark background, so it fills the rounded tile.
                    ecosystem.id !== 'zangetsu-js' && 'p-1.5',
                    ecosystem.keepLogoOnDark && 'logo-img logo-keep',
                  )}
                />
              </span>
              <div className="min-w-0">
                <h4 className="text-[0.95rem] font-medium tracking-[-0.015em] text-ink">
                  {ecosystem.name}
                </h4>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-muted ring-1 ring-ink/8 dark:bg-white/[0.06] dark:text-white/70 dark:ring-white/10">
                    {ecosystem.content}
                  </span>
                  <span
                    className={cn(
                      'rounded-full px-2 py-0.5 text-[11px] font-medium',
                      ecosystem.worksOnIos
                        ? 'bg-crimson/10 text-accent-ink dark:bg-crimson/20 dark:text-[#f87171]'
                        : 'bg-white text-faint ring-1 ring-ink/8 dark:bg-white/[0.06] dark:text-white/55 dark:ring-white/10',
                    )}
                  >
                    {ecosystem.worksOnIos ? 'Android & iOS' : 'Android only'}
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{ecosystem.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Reveal className="mt-4">
        <Callout tone="warn" icon={TriangleAlert} title="iOS compatibility">
          <p>
            CloudStream, Aniyomi and Mihon repositories work on{' '}
            <span className="font-medium text-ink">Android only</span> — they do not run on iOS.
            Everything else listed here runs on both.
          </p>
        </Callout>
      </Reveal>

      {/* Repositories table + mandatory disclaimer */}
      <div className="mt-10">
        <h3 className="text-[1.15rem] font-medium tracking-[-0.02em] text-ink">Repositories</h3>
        <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">
          Copy a URL, then paste it under the matching ecosystem in{' '}
          <span className="font-medium text-ink">Settings → Sources → Manage sources</span>.
        </p>

        <Reveal className={cn(cardBase, 'mt-4 overflow-hidden')}>
          <div className="overflow-x-auto">
            <table className="stack-table w-full border sm:min-w-[680px]-collapse text-left">
              <caption className="sr-only">
                Zangetsu source repositories, their content type, ecosystem and maintainer
              </caption>
              <thead>
                <tr className="border-b border-ink/8 dark:border-white/10">
                  <th scope="col" className="px-5 py-3.5 text-[12.5px] font-medium text-faint sm:px-6">
                    Repository
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-[12.5px] font-medium text-faint sm:px-6">
                    Content
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-[12.5px] font-medium text-faint sm:px-6">
                    Ecosystem
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-[12.5px] font-medium text-faint sm:px-6">
                    Maintainer
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-[12.5px] font-medium text-faint sm:px-6">
                    URL
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/6 dark:divide-white/8">
                {repositories.map((repo) => (
                  <tr key={repo.id}>
                    <th scope="row" className="px-5 py-3.5 sm:px-6">
                      <span className="flex items-center gap-2 text-[0.9375rem] font-medium text-ink">
                        {repo.name}
                        {repo.maintainer === 'official' && (
                          <span className="rounded-full bg-crimson px-2 py-0.5 text-[10.5px] font-medium text-white">
                            Official
                          </span>
                        )}
                      </span>
                      {!repo.name.toLowerCase().includes(repo.owner.toLowerCase()) && (
                        <span className="mt-0.5 block text-[12px] font-normal text-faint">
                          {repo.owner}
                        </span>
                      )}
                    </th>
                    <td className="px-5 py-3.5 text-[0.875rem] text-muted sm:px-6">{repo.content}</td>
                    <td className="px-5 py-3.5 sm:px-6">
                      <span className="inline-flex rounded-full border border-ink/10 bg-white px-2.5 py-1 font-mono text-[11.5px] font-medium text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
                        {repo.ecosystem}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-[0.875rem] text-muted max-sm:hidden sm:px-6">
                      {repo.maintainer === 'official' ? 'Project (official)' : 'Third-party (community)'}
                    </td>
                    <td className="px-5 py-3.5 sm:px-6">
                      <RepoUrl repo={repo} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="mt-4">
          <Callout tone="info" icon={ShieldCheck} title="Official vs. community repositories">
            <p>{repositoryDisclaimer}</p>
          </Callout>
        </div>
      </div>

      {/* Real Sources screenshot */}
      <Reveal className={cn(cardBase, 'mt-8 p-5 sm:p-6')} delay={60}>
        <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.55fr)]">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-[13px] font-medium text-accent-ink">
              <Settings className="h-4 w-4" aria-hidden="true" />
              Settings → Sources
            </p>
            <h3 className="mt-2 text-[1.25rem] font-medium tracking-[-0.025em] text-ink">
              What you should see once sources are added
            </h3>
            <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
              Pick an ecosystem, choose “Add repository”, paste the URL and install the sources you
              want. Later, the same screen shows an update badge when sources have new versions.
            </p>
            <ul className="mt-4 space-y-2">
              {[
                'Empty on first launch — that is expected.',
                'Sources install per ecosystem.',
                'Run Source health from here if playback misbehaves.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[0.875rem] leading-relaxed text-muted">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-crimson/10 text-crimson dark:bg-crimson/20 dark:text-[#f87171]">
                    <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="mx-auto w-full max-w-[220px]">
            <ScreenshotFrame slot={sourcesScreenshot} className="w-full" />
          </div>
        </div>
      </Reveal>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/*                           Section 4 — Android TV                           */
/* -------------------------------------------------------------------------- */

const tvControls = [
  { keys: 'Arrows', action: 'Move', detail: 'Move focus between posters, rows and menus.' },
  { keys: 'OK', action: 'Select', detail: 'Open the focused item or play it.' },
  { keys: 'Back', action: 'Go up', detail: 'Step back one layer.' },
  { keys: 'Hold OK', action: 'Quick menu', detail: 'Open a poster’s quick menu.' },
]

/* -------------------------------------------------------------------------- */
/*                           Section 5 — troubleshooting                     */
/* -------------------------------------------------------------------------- */

const troubleshootingSteps = [
  {
    title: 'Try the same title from a different source',
    body: 'If it plays from another source, the first source is broken — not Zangetsu or your device.',
  },
  {
    title: 'Run Source health',
    body: 'Open Settings → Sources → Source health to test your installed sources and flag the dead ones.',
  },
  {
    title: 'Update your sources',
    body: 'Look for the update badge on the Sources screen and update your sources.',
  },
  {
    title: 'Slow starts or buffering stalls',
    body: 'Update the app first, then raise the buffer in Settings → Playback, switch server, or try an external player.',
  },
  {
    title: 'Missing the Quality button?',
    body: 'The Quality button lists resolutions inside the current stream. If it is missing, that source reported no quality options.',
  },
]

/* -------------------------------------------------------------------------- */
/*                           Section 6 — power-user tips                     */
/* -------------------------------------------------------------------------- */

const tipGroups: Array<{
  title: string
  icon: IconComponent
  intro: string
  items: string[]
}> = [
  {
    title: 'Library & sync',
    icon: Layers,
    intro: 'Keep your lists and history together across devices.',
    items: [
      'Trackers: AniList, MyAnimeList, Simkl and MangaBaka.',
      'Separate Viewer Profiles, each with its own library and history.',
      'Settings backup and restore.',
    ],
  },
  {
    title: 'Watching',
    icon: MonitorPlay,
    intro: 'Make every episode play the way you like.',
    items: [
      'Offline downloads, including segmented streams.',
      'Chromecast casting.',
      'Watch Party with synced playback and chat.',
      'Subtitle styling and translation.',
      'Playback speed memory.',
      'Anime4K upscaling.',
    ],
  },
  {
    title: 'Reading & discovery',
    icon: BookOpen,
    intro: 'Manga and light novels are first-class citizens too.',
    items: [
      'Manga and Light Novel readers with online manga translation.',
      'Episode notifications.',
      'Release schedule calendar.',
    ],
  },
  {
    title: 'Privacy',
    icon: EyeOff,
    intro: 'Watch without leaving a trace.',
    items: ['Incognito mode pauses history, scrobbling and Discord presence.'],
  },
]

/* -------------------------------------------------------------------------- */
/*                                    Page                                    */
/* -------------------------------------------------------------------------- */

export function GuidePage() {
  useDocumentTitle(
    'Zangetsu Guide — setup, sources, Android TV & troubleshooting',
    'The complete Zangetsu user and setup guide: why the home screen starts empty, which build to download, how to add repositories and sources, Android TV controls, playback troubleshooting and power-user tips.',
  )

  const [activeId, setActiveId] = useState(guideSections[0].id)

  useEffect(() => {
    // Section anchors land at ~232px from the top (scroll-padding + scroll-mt).
    // The section whose top has most recently crossed this reading line is active.
    const READING_LINE = 260
    const update = () => {
      let current = guideSections[0].id
      for (const section of guideSections) {
        const node = document.getElementById(section.id)
        if (node && node.getBoundingClientRect().top <= READING_LINE) current = section.id
      }
      setActiveId(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="pb-20 md:pb-28">
      {/* Hero */}
      <section className="relative overflow-hidden pb-10 pt-8 md:pb-14 md:pt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(58%_58%_at_50%_0%,rgba(220,38,38,0.11),rgba(220,38,38,0.04)_46%,transparent_76%)] dark:bg-[radial-gradient(58%_56%_at_50%_0%,rgba(220,38,38,0.2),rgba(220,38,38,0.06)_46%,transparent_76%)]"
        />
        <div
          aria-hidden="true"
          className="dot-grid pointer-events-none absolute -top-12 right-[-6rem] -z-10 hidden h-[360px] w-[460px] opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_68%)] lg:block"
        />
        <div className="wrap">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
            <div>
              <span className="eyebrow">User &amp; setup guide</span>
              <h1 className="hero-title mt-4 max-w-[14ch] text-ink">
                Everything after the download.
              </h1>
              <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-muted md:text-[1.1875rem]">
                Pick the right build, add repositories and sources, set up the TV with a remote, and
                fix playback without guessing. Six short sections — no account required.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <Link to="/#downloads" className={btnPrimary}>
                  <Download className="h-[17px] w-[17px]" strokeWidth={2.1} aria-hidden="true" />
                  Go to downloads
                </Link>
                <a href="#sources" className={btnSecondary}>
                  How sources work
                  <ArrowDown className="h-4 w-4 text-faint" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className={cn(cardBase, 'p-5 sm:p-6')}>
              <p className="text-[13px] font-medium text-faint">At a glance</p>
              <ul className="mt-4 divide-y divide-line">
                {[
                  { icon: ShieldCheck, label: 'Distribution', value: 'GitHub Releases only' },
                  { icon: Smartphone, label: 'No account needed', value: 'Sign in is optional' },
                  { icon: ListChecks, label: 'Platforms', value: 'Android · TV · iOS · Apple TV · Windows' },
                  { icon: Languages, label: 'License', value: 'GPL-3.0 open source' },
                ].map((row) => (
                  <li key={row.label} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.6rem] border border-ink/8 bg-white text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
                      <row.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-ink">{row.label}</span>
                      <span className="mt-0.5 block text-xs font-medium leading-snug text-muted">
                        {row.value}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <MobileJumpNav activeId={activeId} />

      <div className="wrap mt-10 lg:mt-14">
        <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14 xl:gap-20">
          <aside className="hidden lg:block">
            <DesktopToc activeId={activeId} />
          </aside>

          <div className="min-w-0 space-y-16 md:space-y-24">
            {/* 01 — Quick start */}
            <section id="quick-start" aria-labelledby="guide-quick-start-title" className={sectionAnchor}>
              <SectionHeader
                index="01"
                kicker="Quick start"
                title="Why the home screen is empty"
                titleId="guide-quick-start-title"
                icon={Rocket}
              >
                Zangetsu is a player, library and tracker — it does not ship with any content built
                in. It installs with{' '}
                <span className="font-medium text-ink">zero sources</span>, so an empty home screen
                on first launch is expected. Add a repository once and the app comes to life.
              </SectionHeader>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <Reveal className={cn(cardBase, 'p-5 sm:p-6')}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-[0.8rem] bg-crimson/10 text-crimson dark:bg-crimson/20 dark:text-[#f87171]">
                    <Layers className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-[1.1rem] font-medium tracking-[-0.02em] text-ink">
                    What is a source?
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                    A source is a plugin that searches one site. Each source connects Zangetsu to a
                    single website so you can search it and play or read what it offers.
                  </p>
                </Reveal>
                <Reveal className={cn(cardBase, 'p-5 sm:p-6')} delay={70}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-[0.8rem] border border-ink/8 bg-white text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
                    <ListChecks className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-[1.1rem] font-medium tracking-[-0.02em] text-ink">
                    What is a repository?
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                    A repository is a URL that lists plugins. Paste it into Zangetsu, pick the
                    sources you want from the list, and install them.
                  </p>
                </Reveal>
              </div>

              <Reveal className="mt-4">
                <Callout tone="accent" icon={ShieldCheck} title="Distribution & privacy">
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {[
                      'GitHub Releases only — Zangetsu is not on Google Play.',
                      'GPL-3.0 open source.',
                      'Zero ads, analytics or telemetry. The only automatic network call is the GitHub update check.',
                      'In-app updates, with an opt-in beta channel.',
                      'Optional account: email and password are used only to sync your list, history and progress across devices.',
                      'Watching and reading work without signing in.',
                    ].map((fact) => (
                      <li key={fact} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#f87171]">
                          <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2.5 pt-1.5">
                    <Link
                      to="/#downloads"
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-crimson px-4 text-sm font-medium text-white transition-colors hover:bg-crimson-strong"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      Download latest
                    </Link>
                    <a
                      href={links.github.releases}
                      {...externalLinkProps}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-medium text-canvas transition-colors hover:border-white/45 hover:bg-white/[0.06]"
                    >
                      GitHub Releases
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </Callout>
              </Reveal>

              <Reveal className="mt-4 grid gap-3 sm:grid-cols-3" delay={60}>
                {[
                  { n: '1', label: 'Download the right build', href: '#install', icon: Download },
                  { n: '2', label: 'Add a repository', href: '#sources', icon: Layers },
                  { n: '3', label: 'Install sources & watch', href: '#troubleshooting', icon: Play },
                ].map((step) => (
                  <a
                    key={step.n}
                    href={step.href}
                    className="group flex items-center gap-3 rounded-[1.25rem] border border-ink/8 bg-canvas px-4 py-3.5 transition-colors hover:border-ink/25 dark:border-white/10 dark:hover:border-white/25"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[11px] font-medium text-canvas">
                      {step.n}
                    </span>
                    <span className="min-w-0 flex-1 text-[13.5px] font-medium text-ink">{step.label}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </Reveal>
            </section>

            {/* 02 — Downloads & installing */}
            <section id="install" aria-labelledby="guide-install-title" className={sectionAnchor}>
              <SectionHeader
                index="02"
                kicker="Downloads & installing"
                title="Choosing the right download"
                titleId="guide-install-title"
                icon={Download}
              >
                Every Android build comes from the same release page. Pick the one that matches your
                device — when in doubt, the universal APK is the safest choice.
              </SectionHeader>
              <DownloadsSectionContent />
            </section>

            {/* 03 — Repositories & sources */}
            <section id="sources" aria-labelledby="guide-sources-title" className={sectionAnchor}>
              <SectionHeader
                index="03"
                kicker="Repositories & sources"
                title="Adding repositories & sources"
                titleId="guide-sources-title"
                icon={Layers}
              >
                Everything you watch or read comes from sources you add yourself. Zangetsu supports
                eight ecosystems, each with its own format.
              </SectionHeader>
              <SourcesSectionContent />
            </section>

            {/* 04 — Android TV */}
            <section id="android-tv" aria-labelledby="guide-tv-title" className={sectionAnchor}>
              <SectionHeader
                index="04"
                kicker="Android TV"
                title="Android TV setup & remote controls"
                titleId="guide-tv-title"
                icon={Tv}
              >
                The TV build is made for the couch. Install the{' '}
                <span className="font-mono text-[0.9em] font-medium text-ink">TV</span> build and
                Zangetsu switches automatically to the D-pad interface.
              </SectionHeader>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {tvControls.map((control, index) => (
                  <Reveal
                    key={control.keys}
                    className={cn(cardBase, 'flex items-start gap-4 p-5')}
                    delay={index * 50}
                  >
                    <kbd className="inline-flex h-10 min-w-[4.25rem] shrink-0 items-center justify-center rounded-[0.75rem] border border-ink/12 bg-white px-2.5 font-mono text-[12px] font-medium text-ink shadow-[0_1px_2px_rgba(9,9,11,0.05)] dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:shadow-none">
                      {control.keys}
                    </kbd>
                    <div className="min-w-0">
                      <p className="text-[0.95rem] font-medium text-ink">{control.action}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted">{control.detail}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal className={cn(cardBase, 'mt-4 flex flex-col gap-5 p-5 sm:p-6')} delay={80}>
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.8rem] bg-crimson/10 text-crimson dark:bg-crimson/20 dark:text-[#f87171]">
                    <QrCode className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[1.05rem] font-medium tracking-[-0.02em] text-ink">
                      QR sign-in &amp; trackers
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                      Open{' '}
                      <span className="font-medium text-ink">Settings → Connections → Connect</span>{' '}
                      and scan the QR code with your phone. The same flow connects both AniList and
                      MyAnimeList — no remote typing required.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal className="mt-4">
                <Callout tone="info" icon={Sparkles} title="Pro tip: set up repositories on your phone first">
                  <p>
                    Typing long repository URLs with a TV remote is painful. Add your repositories
                    and sources on your phone first, then sign in or sync on the TV.
                  </p>
                </Callout>
              </Reveal>
            </section>

            {/* 05 — Troubleshooting */}
            <section
              id="troubleshooting"
              aria-labelledby="guide-troubleshooting-title"
              className={sectionAnchor}
            >
              <SectionHeader
                index="05"
                kicker="Troubleshooting"
                title="Playback troubleshooting, step by step"
                titleId="guide-troubleshooting-title"
                icon={Wrench}
              >
                Work down this list in order. Most playback problems are a broken source or an
                outdated extension — not the app itself.
              </SectionHeader>

              <ol className="mt-7 space-y-3">
                {troubleshootingSteps.map((step, index) => (
                  <Reveal
                    key={step.title}
                    as="li"
                    className={cn(cardBase, 'flex items-start gap-4 p-5 sm:p-6')}
                    delay={index * 45}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[12px] font-medium text-canvas">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[1.05rem] font-medium leading-snug tracking-[-0.02em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>

              <Reveal className="mt-4">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[1.35rem] border border-ink/8 bg-canvas px-5 py-4 text-[13px] text-muted dark:border-white/10">
                  <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                    <RefreshCw className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                    Quick path
                  </span>
                  <span>Different source</span>
                  <span className="text-faint" aria-hidden="true">→</span>
                  <span>Source health</span>
                  <span className="text-faint" aria-hidden="true">→</span>
                  <span>Update sources</span>
                  <span className="text-faint" aria-hidden="true">→</span>
                  <span>Buffer / server / external player</span>
                </div>
              </Reveal>
            </section>

            {/* 06 — Features & tips */}
            <section id="features" aria-labelledby="guide-features-title" className={sectionAnchor}>
              <SectionHeader
                index="06"
                kicker="Power-user tips"
                title="Features & power-user tips"
                titleId="guide-features-title"
                icon={Sparkles}
              >
                Once playback works, these are the corners worth exploring — from trackers and
                profiles to casting, reading and incognito mode.
              </SectionHeader>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {tipGroups.map((group, index) => (
                  <Reveal
                    key={group.title}
                    as="article"
                    className={cn(cardBase, 'flex flex-col p-5 sm:p-6')}
                    delay={index * 60}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.8rem] border border-ink/8 bg-white text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
                        <group.icon className="h-[17px] w-[17px]" strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <h3 className="text-[1.1rem] font-medium tracking-[-0.02em] text-ink">
                        {group.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{group.intro}</p>
                    <ul className="mt-4 space-y-2.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-muted"
                        >
                          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>

              {/* Closing callout */}
              <Reveal className={cn(cardBase, 'mt-4 p-5 sm:p-6')}>
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.8rem] border border-ink/8 bg-white text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
                      <MessagesSquare className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[1.05rem] font-medium tracking-[-0.02em] text-ink">
                        Still stuck? Bring the details.
                      </h3>
                      <p className="mt-1.5 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
                        Tell the community which build you installed, which source you tried and
                        what step in the troubleshooting list you reached.
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2.5">
                    <a href={links.community.discord} {...externalLinkProps} className={btnPrimary}>
                      Join the Discord
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <Link to="/#downloads" className={btnSecondary}>
                      Downloads
                    </Link>
                  </div>
                </div>
              </Reveal>

              <Reveal className="mt-4">
                <div className="flex flex-wrap items-center gap-2 px-1 text-[13px] text-faint">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  <span>Also useful:</span>
                  <Link to="/#faq" className="font-medium text-muted underline decoration-line-strong underline-offset-4 hover:text-ink">
                    FAQ
                  </Link>
                  <span aria-hidden="true">·</span>
                  <Link
                    to="/reset-password"
                    className="font-medium text-muted underline decoration-line-strong underline-offset-4 hover:text-ink"
                  >
                    Reset password
                  </Link>
                  <span aria-hidden="true">·</span>
                  <a
                    href={links.github.issues}
                    {...externalLinkProps}
                    className="inline-flex items-center gap-1 font-medium text-muted underline decoration-line-strong underline-offset-4 hover:text-ink"
                  >
                    Report an issue
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
