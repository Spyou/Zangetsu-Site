import { useCallback, useId, useRef, type ComponentType, type KeyboardEvent, type ReactNode, type SVGProps } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  Download,
  FileArchive,
  Info,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Tv,
} from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { links, type PlatformKey } from '../../config/links'
import type { ReleaseInfo } from '../../config/releases'
import { useReleases } from '../../hooks/useReleases'
import { findAsset, formatBytes, type AssetKey } from '../../lib/github'
import { formatReleaseDate } from '../../lib/time'
import { cn, externalLinkProps } from '../../lib/ui'
import { AppleIcon, AppleTvIcon, AndroidIcon, GithubIcon, WindowsIcon } from '../BrandIcons'
import { Reveal } from '../Reveal'

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

interface TabDef {
  key: PlatformKey
  label: string
  shortLabel: string
  icon: IconComponent
}

const tabs: TabDef[] = [
  { key: 'android', label: 'Android', shortLabel: 'Android', icon: AndroidIcon },
  { key: 'android-tv', label: 'Android TV', shortLabel: 'Android TV', icon: Tv },
  { key: 'ios', label: 'iOS & Apple TV', shortLabel: 'iOS & tvOS', icon: AppleIcon },
  { key: 'windows', label: 'Windows', shortLabel: 'Windows', icon: WindowsIcon },
]

function isPlatformKey(value: string | null): value is PlatformKey {
  return value === 'android' || value === 'android-tv' || value === 'ios' || value === 'windows'
}

/* -------------------------------------------------------------------------- */
/*                                Small pieces                                */
/* -------------------------------------------------------------------------- */

function SourceBadge() {
  const { source } = useReleases()
  const live = source === 'live' || source === 'cached'
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3 py-1.5 text-xs font-medium text-muted dark:border-white/10 dark:bg-white/[0.04]"
      title={
        live
          ? 'Version, file size and download links come from the GitHub Releases API.'
          : 'GitHub could not be reached right now, so this is the last known release. Buttons open GitHub Releases.'
      }
    >
      <span className="relative flex h-1.5 w-1.5">
        {live && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson opacity-60" />}
        <span className={cn('relative inline-flex h-1.5 w-1.5 rounded-full', live ? 'bg-crimson' : 'bg-faint')} />
      </span>
      {live ? 'Live from GitHub' : source === 'loading' ? 'Checking GitHub…' : 'Last known release · links open GitHub'}
    </span>
  )
}

function FileMeta({ items }: { items: Array<string | null | undefined | false> }) {
  const visible = items.filter((item): item is string => Boolean(item))
  return (
    <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-faint">
      {visible.map((item, index) => (
        <span key={item} className="inline-flex items-center gap-2">
          {index > 0 && <span className="h-1 w-1 rounded-full bg-line-strong" aria-hidden="true" />}
          {item}
        </span>
      ))}
    </p>
  )
}

interface VariantCardProps {
  title: string
  badge?: string
  description: string
  fileName?: string
  meta: Array<string | null | undefined | false>
  href: string
  primary?: boolean
  icon: IconComponent
  accent?: boolean
}

function VariantCard({
  title,
  badge,
  description,
  fileName,
  meta,
  href,
  primary = false,
  icon: Icon,
  accent = false,
}: VariantCardProps) {
  return (
    <div
      className={cn(
        'flex flex-col rounded-[1.65rem] border p-5 transition-colors duration-300 sm:p-6',
        accent
          ? 'border-transparent bg-ink text-canvas shadow-[0_28px_64px_-42px_rgba(9,9,11,0.55)] dark:shadow-[0_28px_64px_-44px_rgba(255,255,255,0.3)]'
          : 'border-ink/8 bg-surface text-ink hover:border-ink/20 dark:border-white/10 dark:hover:border-white/25',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.8rem]',
            accent ? 'bg-crimson text-white' : 'border border-ink/8 bg-white text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white',
          )}
        >
          <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
        </span>
        {badge && (
          <span
            className={cn(
              'rounded-full px-2.5 py-1 text-[11px] font-medium',
              accent ? 'bg-crimson text-white' : 'border border-ink/10 bg-white/70 text-muted dark:border-white/10 dark:bg-white/[0.05]',
            )}
          >
            {badge}
          </span>
        )}
      </div>

      <h4
        className={cn(
          'mt-4 font-medium tracking-[-0.028em]',
          primary ? 'text-[1.6rem] leading-[1.15] sm:text-[1.9rem]' : 'text-[1.15rem] leading-snug',
        )}
      >
        {title}
      </h4>
      <p className={cn('mt-1.5 text-[0.875rem] leading-relaxed', accent ? 'text-canvas/65' : 'text-muted')}>
        {description}
      </p>
      {fileName && (
        <p
          className={cn(
            'mt-3 truncate font-mono text-[11px] font-medium',
            accent ? 'text-canvas/55' : 'text-faint',
          )}
          title={fileName}
        >
          {fileName}
        </p>
      )}
      <FileMeta items={meta} />

      <a
        href={href}
        {...externalLinkProps}
        className={cn(
          primary ? 'mt-5 h-12 w-full px-5' : 'mt-5 h-11 w-full px-4',
          accent
            ? 'inline-flex items-center justify-center gap-2 rounded-full bg-crimson text-[0.9375rem] font-medium text-white transition-colors duration-200 hover:bg-crimson-strong'
            : 'inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white text-sm font-medium text-ink transition-colors duration-200 hover:border-ink/40 hover:bg-canvas dark:border-white/15 dark:bg-white/[0.05] dark:hover:border-white/35 dark:hover:bg-white/[0.08]',
        )}
      >
        <Download className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
        <span className="truncate">Download</span>
        <span className={cn('text-xs font-medium', accent ? 'text-white/70' : 'text-faint')}>
          {meta.find((m) => typeof m === 'string' && m.includes('MB')) ?? ''}
        </span>
      </a>
    </div>
  )
}

function NoteCard({
  title = 'Good to know',
  items,
  children,
}: {
  title?: string
  items?: ReactNode[]
  children?: ReactNode
}) {
  return (
    <div className="rounded-[1.65rem] border border-ink/8 bg-surface p-5 sm:p-6 dark:border-white/10">
      <h4 className="flex items-center gap-2 text-[0.9375rem] font-medium tracking-[-0.015em] text-ink">
        <Info className="h-4 w-4 text-crimson" aria-hidden="true" />
        {title}
      </h4>
      {items && (
        <ul className="mt-4 space-y-3">
          {items.map((item, index) => (
            <li key={index} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-muted">
              <span className="mt-[0.45rem] flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
                <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {children}
    </div>
  )
}

function releaseFallbackLink(label = 'Open GitHub Releases') {
  return (
    <a
      href={links.github.releases}
      {...externalLinkProps}
      className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink hover:underline"
    >
      {label}
      <ArrowUpRight
        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  )
}

/** Finds an asset for a variant, preferring the newest release, falling back to GitHub Releases. */
function resolveAsset(releases: ReleaseInfo[], key: AssetKey, fallbackRelease?: ReleaseInfo) {
  const match = findAsset(releases, key)
  if (match) {
    return {
      href: match.asset.downloadUrl,
      fileName: match.asset.name,
      size: formatBytes(match.asset.size),
      release: match.release as ReleaseInfo,
      matched: true,
    }
  }
  return {
    href: links.github.releases,
    fileName: undefined,
    size: '',
    release: fallbackRelease ?? releases[0],
    matched: false,
  }
}

/* -------------------------------------------------------------------------- */
/*                                  Panels                                    */
/* -------------------------------------------------------------------------- */

function AndroidPanel() {
  const { releases, latest } = useReleases()
  const arm64 = resolveAsset(releases, 'arm64', latest)
  const armv7 = resolveAsset(releases, 'armv7', latest)
  const universal = resolveAsset(releases, 'universal', latest)
  const tvBeta = resolveAsset(releases, 'tv', latest)

  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:gap-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
        <div className="sm:col-span-2">
          <VariantCard
            primary
            accent
            icon={AndroidIcon}
            title="Android APK"
            badge="Recommended"
            description="For nearly every modern phone and tablet. Built for 64-bit ARM devices and the smoothest playback."
            fileName={arm64.fileName ?? `Zangetsu-v${latest.version}-arm64-v8a.apk`}
            meta={[`v${arm64.release.version}`, arm64.size || 'Size on GitHub', formatReleaseDate(arm64.release.publishedAt)]}
            href={arm64.href}
          />
        </div>
        <VariantCard
          icon={Cpu}
          title="32-bit APK · armeabi-v7a"
          badge="For older phones"
          description="32-bit ARM devices or emulators that can't run the 64-bit build."
          fileName={armv7.fileName ?? (armv7.matched ? undefined : `Zangetsu-v${latest.version}-armeabi-v7a.apk`)}
          meta={[`v${armv7.release.version}`, armv7.size || 'Size on GitHub', 'armeabi-v7a']}
          href={armv7.href}
        />
        <VariantCard
          icon={Smartphone}
          title="Universal APK"
          badge="Largest file"
          description="Bundles every architecture. Use it if you're unsure which chip your device has."
          fileName={universal.fileName ?? `Zangetsu-v${latest.version}-universal.apk`}
          meta={[`v${universal.release.version}`, universal.size || 'Size on GitHub', 'All architectures']}
          href={universal.href}
        />
        <div className="sm:col-span-2">
          <VariantCard
            icon={Tv}
            title="Android TV build (beta)"
            badge="For TV boxes"
            description="Use this build on Android TV, Google TV and TV boxes — many of them are 32-bit, so the phone build can crash. Prefer the universal APK if the TV build misbehaves."
            fileName={tvBeta.fileName ?? `Zangetsu-v${latest.version}-tv-beta.apk`}
            meta={[`v${tvBeta.release.version}`, tvBeta.size || 'Size on GitHub', 'D-pad remote ready']}
            href={tvBeta.href}
          />
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:gap-5">
        <NoteCard
          title="Before you install"
          items={[
            <>
              You&apos;re on <span className="font-semibold text-ink">Android 5.0 or newer</span>. Allow
              &ldquo;Install unknown apps&rdquo; for your browser or file manager when prompted.
            </>,
            <>
              Installing over an older Zangetsu keeps your library and settings. Updates arrive
              through the built-in GitHub updater.
            </>,
            <>
              Zangetsu ships with <span className="font-semibold text-ink">no sources</span>. Add
              your own under Settings → Sources after the first launch.
            </>,
          ]}
        />
        <div className="rounded-[1.65rem] border border-ink/8 bg-white p-5 dark:border-white/10 dark:bg-transparent sm:p-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-[0.8rem] bg-surface text-ink">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="text-[0.9375rem] font-medium tracking-[-0.015em]">Every build is open source</p>
          </div>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
            No ads, no trackers, no telemetry. Inspect the code or build it yourself any time.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/guide#install" className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent-ink">
              Full setup guide
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            {releaseFallbackLink('All releases')}
          </div>
        </div>
      </div>
    </div>
  )
}

function AndroidTvPanel() {
  const { releases, latest } = useReleases()
  const tv = resolveAsset(releases, 'tv', latest)
  const universal = resolveAsset(releases, 'universal', latest)

  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:gap-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
        <div className="sm:col-span-2">
          <VariantCard
            primary
            accent
            icon={Tv}
            title="Zangetsu for Android TV"
            badge="TV beta"
            description="A 10-foot interface built around your remote. Big focus rings, D-pad navigation and a quick menu when you hold OK on a poster."
            fileName={tv.fileName ?? `Zangetsu-v${latest.version}-tv-beta.apk`}
            meta={[`v${tv.release.version}`, tv.size || 'Size on GitHub', formatReleaseDate(tv.release.publishedAt)]}
            href={tv.href}
          />
        </div>
        <VariantCard
          icon={Smartphone}
          title="Universal APK"
          badge="Plan B"
          description="If the TV build gives you trouble, install the universal APK instead — it works on TV boxes too, including 32-bit ones."
          fileName={universal.fileName ?? `Zangetsu-v${latest.version}-universal.apk`}
          meta={[`v${universal.release.version}`, universal.size || 'Size on GitHub', 'All architectures']}
          href={universal.href}
        />
        <div className="flex flex-col justify-between rounded-[1.65rem] border border-ink/8 bg-surface p-5 dark:border-white/10 sm:p-6">
          <div>
            <p className="text-[13px] font-medium text-faint">Three ways to install</p>
            <ul className="mt-3.5 space-y-2.5 text-[0.9375rem] leading-relaxed text-muted">
              <li>
                <span className="font-semibold text-ink">Downloader app</span> — enter the release URL
                on your TV.
              </li>
              <li>
                <span className="font-semibold text-ink">Send Files to TV</span> — install on your phone
                and TV, then beam the APK across.
              </li>
              <li>
                <span className="font-semibold text-ink">ADB</span> —{' '}
                <code className="rounded-md bg-canvas px-1.5 py-0.5 font-mono text-[11.5px] text-ink">adb install zangetsu.apk</code>
              </li>
            </ul>
          </div>
          <Link to="/guide#android-tv" className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent-ink">
            Android TV setup guide
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:gap-5">
        <NoteCard
          title="Made for the remote"
          items={[
            'Move with the D-pad arrows, select with OK and step back with Back.',
            'Hold OK on any poster to open the quick menu for play, details and more.',
            <>
              Sign in without typing: <span className="font-semibold text-ink">Settings → Connections → Connect</span>{' '}
              shows a QR code for AniList, MAL or Simkl.
            </>,
            'Many TV boxes are 32-bit — the arm64 phone build can crash on them, so use the TV or universal build.',
          ]}
        />
        <div className="rounded-[1.65rem] border border-ink/8 bg-white p-5 dark:border-white/10 dark:bg-transparent sm:p-6">
          <p className="text-[0.9375rem] leading-relaxed text-muted">
            Setting up on a new TV? The step-by-step walkthrough covers installing without a Play
            Store listing.
          </p>
          <div className="mt-3">{releaseFallbackLink('Browse all releases')}</div>
        </div>
      </div>
    </div>
  )
}

function IosPanel() {
  const { releases, latest } = useReleases()
  const appleTv = resolveAsset(releases, 'appleTv', latest)
  const iosIpa = resolveAsset(releases, 'ios', latest)
  const sourceRelease = appleTv.matched ? appleTv.release : iosIpa.matched ? iosIpa.release : null

  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:gap-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
        {/* iPhone & iPad — TestFlight */}
        <div className="relative overflow-hidden rounded-[1.65rem] border border-transparent bg-ink p-5 text-canvas shadow-[0_28px_64px_-42px_rgba(9,9,11,0.55)] sm:col-span-2 sm:p-6 dark:shadow-[0_28px_64px_-44px_rgba(255,255,255,0.3)]">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-[0.8rem] bg-white text-[#09090b]">
                  <AppleIcon className="h-[19px] w-[19px]" />
                </span>
                <span className="rounded-full bg-crimson px-2.5 py-1 text-[11px] font-medium text-white">
                  TestFlight beta
                </span>
              </div>
              <h4 className="mt-4 text-[1.6rem] font-medium leading-[1.15] tracking-[-0.028em] sm:text-[1.9rem]">
                Zangetsu on iPhone &amp; iPad
              </h4>
              <p className="mt-2 max-w-lg text-[0.9375rem] leading-relaxed text-canvas/70">
                Apple doesn&apos;t allow sideloaded APKs, so iOS builds are distributed through
                TestFlight. Install TestFlight, then join the public beta — no invite code needed.
              </p>
            </div>
            <a
              href={links.platforms.testflight}
              {...externalLinkProps}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-crimson px-5 text-[0.9375rem] font-medium text-white transition-colors duration-200 hover:bg-crimson-strong"
            >
              <Download className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              Join the beta
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <ol className="mt-6 grid gap-2.5 sm:grid-cols-3">
            {[
              { step: '1', title: 'Get TestFlight', body: 'Free from the App Store.' },
              { step: '2', title: 'Join the beta', body: 'Tap Join on the public TestFlight page.' },
              { step: '3', title: 'Install Zangetsu', body: 'It appears right in TestFlight.' },
            ].map((item) => (
              <li key={item.step} className="rounded-[15px] border border-canvas/10 bg-canvas/[0.055] p-3.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#09090b]">
                  {item.step}
                </span>
                <p className="mt-2.5 text-[12.5px] font-medium tracking-[-0.01em]">{item.title}</p>
                <p className="mt-0.5 text-[11.5px] leading-relaxed text-canvas/55">{item.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-canvas/60">
            <a
              href={links.platforms.testflightAppStore}
              {...externalLinkProps}
              className="inline-flex items-center gap-1 font-semibold text-canvas underline decoration-canvas/30 underline-offset-4 transition-colors hover:decoration-canvas"
            >
              Get TestFlight from the App Store
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <Link to="/guide#install" className="inline-flex items-center gap-1 font-semibold text-canvas underline decoration-canvas/30 underline-offset-4 transition-colors hover:decoration-canvas">
              iOS install notes
            </Link>
          </div>
        </div>

        {/* Apple TV — beta */}
        <VariantCard
          icon={AppleTvIcon}
          title="Apple TV beta"
          badge="Beta"
          description={
            appleTv.matched
              ? 'Signed tvOS build attached to GitHub Releases. Apple TV support is still in beta, and TestFlight may not include a tvOS build — the .ipa below is the reliable route.'
              : 'Apple TV builds are in beta and published as signed .ipa files on GitHub Releases. The public TestFlight page may not include tvOS.'
          }
          fileName={appleTv.fileName ?? 'Signed tvOS .ipa on GitHub Releases'}
          meta={
            appleTv.matched
              ? [`from v${appleTv.release.version}`, appleTv.size, formatReleaseDate(appleTv.release.publishedAt)]
              : ['Beta', 'GitHub Releases']
          }
          href={appleTv.href}
        />

        <div className="flex flex-col justify-between rounded-[1.65rem] border border-ink/8 bg-surface p-5 dark:border-white/10 sm:p-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-[0.8rem] border border-ink/8 bg-white text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
                <Info className="h-[19px] w-[19px]" aria-hidden="true" />
              </span>
              <p className="text-[1.1rem] font-medium tracking-[-0.022em]">What works on iOS</p>
            </div>
            <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
              The native player, downloads, trackers and Zangetsu&apos;s own JavaScript sources work
              on iPhone, iPad and Apple TV. CloudStream, Aniyomi and Mihon plugins are{' '}
              <span className="font-semibold text-ink">not supported on iOS</span>.
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
            <span className="text-xs font-medium text-faint">
              {sourceRelease
                ? `Apple builds sourced from v${sourceRelease.version}`
                : 'Signed Apple builds live on GitHub Releases'}
            </span>
            {releaseFallbackLink('Releases')}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:gap-5">
        <NoteCard
          title="Sideloading the tvOS build"
          items={[
            'Apple TV is a beta surface: join TestFlight for iPhone and iPad first, and use the signed .ipa for Apple TV if TestFlight doesn\u2019t offer it.',
            <>
              On a Mac, <span className="font-semibold text-ink">Apple Configurator</span> or{' '}
              <span className="font-semibold text-ink">Sideloadly</span> can install the tvOS .ipa on a
              compatible Apple TV.
            </>,
            'Only install builds that come from the official Spyou/Zangetsu releases page.',
            'TestFlight builds expire after 90 days — update through TestFlight when a new build ships.',
          ]}
        />
        <div className="rounded-[1.65rem] border border-ink/8 bg-white p-5 dark:border-white/10 dark:bg-transparent sm:p-6">
          <p className="text-[13px] font-medium text-faint">Latest stable channel</p>
          <p className="mt-2 font-display text-[2rem] leading-none text-ink">v{latest.version}</p>
          <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">
            Android releases ship most often. Apple builds are attached when available, and the
            download above always points to the newest release that carries one.
          </p>
          <div className="mt-4">{releaseFallbackLink('See every release')}</div>
        </div>
      </div>
    </div>
  )
}

function WindowsPanel() {
  const { desktop, latest } = useReleases()
  const installer = findAsset([desktop], 'desktopInstaller')
  const portable = findAsset([desktop], 'desktopPortable')

  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:gap-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
        <div className="sm:col-span-2">
          <div className="relative overflow-hidden rounded-[1.65rem] border border-transparent bg-ink p-5 text-canvas shadow-[0_28px_64px_-42px_rgba(9,9,11,0.55)] sm:p-6 dark:shadow-[0_28px_64px_-44px_rgba(255,255,255,0.3)]">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[0.8rem] bg-white text-[#09090b]">
                    <WindowsIcon className="h-[19px] w-[19px]" />
                  </span>
                  <span className="rounded-full bg-crimson px-2.5 py-1 text-[11px] font-medium text-white">
                    Desktop beta
                  </span>
                </div>
                <h4 className="mt-4 text-[1.6rem] font-medium leading-[1.15] tracking-[-0.028em] sm:text-[1.9rem]">
                  Zangetsu for Windows
                </h4>
                <p className="mt-2 max-w-lg text-[0.9375rem] leading-relaxed text-canvas/70">
                  A separate community project by Spyou, built for keyboard and mouse. Beta software —
                  expect rough edges and frequent updates.
                </p>
                <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-white/55">
                  <span>v{desktop.version}</span>
                  {formatReleaseDate(desktop.publishedAt) && (
                    <>
                      <span className="h-1 w-1 rounded-full bg-white/30" aria-hidden="true" />
                      <span>{formatReleaseDate(desktop.publishedAt)}</span>
                    </>
                  )}
                  <span className="h-1 w-1 rounded-full bg-white/30" aria-hidden="true" />
                  <span>Windows 10 / 11 · 64-bit</span>
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2.5">
                <a
                  href={installer?.asset.downloadUrl ?? links.github.desktopReleases}
                  {...externalLinkProps}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-crimson px-5 text-[0.9375rem] font-medium text-white transition-colors duration-200 hover:bg-crimson-strong"
                >
                  <Download className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                  Download installer
                  {installer && formatBytes(installer.asset.size) && (
                    <span className="text-xs font-medium text-white/70">{formatBytes(installer.asset.size)}</span>
                  )}
                </a>
                <a
                  href={portable?.asset.downloadUrl ?? links.github.desktopReleases}
                  {...externalLinkProps}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-canvas/25 bg-canvas/[0.06] px-5 text-sm font-medium text-canvas transition-colors hover:bg-canvas/10"
                >
                  <FileArchive className="h-4 w-4" aria-hidden="true" />
                  Portable ZIP
                  {portable && formatBytes(portable.asset.size) && (
                    <span className="text-xs font-medium text-canvas/55">{formatBytes(portable.asset.size)}</span>
                  )}
                </a>
              </div>
            </div>
            <p className="mt-5 font-mono text-[11px] font-medium text-canvas/50">
              {installer?.asset.name ?? desktop.assets[0]?.name ?? `Zangetsu-PC-${desktop.version}-setup.exe`}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[1.65rem] border border-ink/8 bg-surface p-5 dark:border-white/10 sm:p-6">
          <div>
            <span className="flex h-10 w-10 items-center justify-center rounded-[0.8rem] border border-ink/8 bg-white text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
              <Monitor className="h-[19px] w-[19px]" aria-hidden="true" />
            </span>
            <h4 className="mt-4 text-[1.1rem] font-medium tracking-[-0.022em]">Installer or portable?</h4>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
              The installer sets up Start Menu shortcuts and updates. The portable ZIP runs from any
              folder — handy for a USB stick or a second PC.
            </p>
          </div>
          <div className="mt-4">{releaseFallbackLink(desktop.assets.length ? `All desktop releases (v${desktop.version})` : 'Desktop releases on GitHub')}</div>
        </div>

        <div className="flex flex-col justify-between rounded-[1.65rem] border border-ink/8 bg-surface p-5 dark:border-white/10 sm:p-6">
          <div>
            <span className="flex h-10 w-10 items-center justify-center rounded-[0.8rem] border border-ink/8 bg-white text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
              <GithubIcon className="h-[17px] w-[17px]" aria-hidden="true" />
            </span>
            <h4 className="mt-4 text-[1.1rem] font-medium tracking-[-0.022em]">A separate repository</h4>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
              The desktop app lives in its own repo, with its own issues and release cadence. Bug
              reports for Windows belong there.
            </p>
          </div>
          <a
            href={links.github.desktop}
            {...externalLinkProps}
            className="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink hover:underline"
          >
            Spyou/Zangetsu-Desktop
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:gap-5">
        <NoteCard
          title="Beta, with an asterisk"
          items={[
            'Windows Desktop is a separate beta project — features can land at a different pace than Android.',
            'The app is free and open source under GPL-3.0; downloads come straight from GitHub Releases.',
            'Windows may show a SmartScreen warning for unsigned beta builds. Only continue if you downloaded from the official repo.',
            'Found a bug? Open it on the Zangetsu-Desktop repository so it reaches the right maintainer.',
          ]}
        />
        <div className="rounded-[1.65rem] border border-ink/8 bg-white p-5 dark:border-white/10 dark:bg-transparent sm:p-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-[0.8rem] bg-surface text-ink">
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="text-[0.9375rem] font-medium tracking-[-0.015em]">Release status</p>
          </div>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
            Desktop beta <span className="font-semibold text-ink">v{desktop.version}</span>
            {formatReleaseDate(desktop.publishedAt) ? ` · ${formatReleaseDate(desktop.publishedAt)}` : ''}. The
            main Zangetsu app is at <span className="font-semibold text-ink">v{latest.version}</span>.
          </p>
          <div className="mt-4">{releaseFallbackLink('Desktop releases')}</div>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*                                   Section                                  */
/* -------------------------------------------------------------------------- */

const panels: Record<PlatformKey, () => ReactNode> = {
  android: AndroidPanel,
  'android-tv': AndroidTvPanel,
  ios: IosPanel,
  windows: WindowsPanel,
}

export function Downloads() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { latest } = useReleases()
  const baseId = useId()
  const reduceMotion = useReducedMotion()
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const param = searchParams.get('platform')
  const activeKey: PlatformKey = isPlatformKey(param) ? param : 'android'
  const activeIndex = tabs.findIndex((tab) => tab.key === activeKey)
  const Panel = panels[activeKey]

  const selectTab = useCallback(
    (key: PlatformKey) => {
      if (key === activeKey) return
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous)
          if (key === 'android') next.delete('platform')
          else next.set('platform', key)
          return next
        },
        { replace: true, preventScrollReset: true, state: { keepScroll: true } },
      )
    },
    [activeKey, setSearchParams],
  )

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next = activeIndex
    if (event.key === 'ArrowRight') next = (activeIndex + 1) % tabs.length
    else if (event.key === 'ArrowLeft') next = (activeIndex - 1 + tabs.length) % tabs.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = tabs.length - 1
    else return
    event.preventDefault()
    selectTab(tabs[next].key)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="downloads" aria-labelledby="downloads-title" className="relative py-20 md:py-28">
      <div className="wrap">
        <Reveal className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">Downloads</span>
            <h2 id="downloads-title" className="section-title mt-3.5 text-ink">
              Pick your screen. We&apos;ll do the rest.
            </h2>
            <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-muted">
              Every download comes straight from GitHub Releases. The newest stable build is{' '}
              <span className="font-semibold text-ink">v{latest.version}</span> — pick a platform and
              grab the right file.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <SourceBadge />
            <a
              href={links.github.releases}
              {...externalLinkProps}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent-ink"
            >
              All releases on GitHub
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal className="mt-9 md:mt-11" delay={60}>
          {/* Platform tabs */}
          <div className="flex justify-start overflow-x-auto pb-1 lg:justify-center">
            <div
              role="tablist"
              aria-label="Choose a platform"
              onKeyDown={onKeyDown}
              className="no-scrollbar flex items-center gap-0.5 rounded-full border border-ink/12 bg-white p-1 shadow-[0_1px_2px_rgba(9,9,11,0.04)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none"
            >
              {tabs.map((tab, index) => {
                const selected = tab.key === activeKey
                return (
                  <button
                    key={tab.key}
                    ref={(node) => {
                      tabRefs.current[index] = node
                    }}
                    id={`${baseId}-tab-${tab.key}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => selectTab(tab.key)}
                    className={cn(
                      'relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[13.5px] font-medium tracking-[-0.012em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson sm:px-5',
                      selected ? 'text-canvas' : 'text-muted hover:text-ink',
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId={`${baseId}-download-pill`}
                        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34, mass: 0.7 }}
                        className="absolute inset-0 rounded-full bg-ink"
                        aria-hidden="true"
                      />
                    )}
                    <tab.icon
                      className={cn('relative z-10 h-4 w-4', selected ? 'text-crimson' : 'text-muted')}
                      aria-hidden="true"
                    />
                    <span className="relative z-10">
                      <span className="sm:hidden">{tab.shortLabel}</span>
                      <span className="hidden sm:inline">{tab.label}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${activeKey}`}
            className="mt-6 md:mt-7"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeKey}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <Panel />
              </motion.div>
            </AnimatePresence>
          </div>

          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs text-faint">
            <span>Files are hosted on GitHub.</span>
            <span className="hidden h-1 w-1 rounded-full bg-line-strong sm:inline-block" aria-hidden="true" />
            <span>
              By downloading you agree to the{' '}
              <a href={links.github.license} {...externalLinkProps} className="font-medium text-muted underline decoration-line-strong underline-offset-4 hover:text-ink">
                GPL-3.0 license
              </a>
              .
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
