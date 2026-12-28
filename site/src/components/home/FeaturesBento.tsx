import {
  ArrowRight,
  Bell,
  BookOpen,
  CalendarDays,
  Captions,
  Check,
  Download,
  EyeOff,
  Languages,
  Layers,
  MessagesSquare,
  MonitorPlay,
  RefreshCw,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { getScreenshot } from '../../config/screenshots'
import { cn } from '../../lib/ui'
import { Reveal } from '../Reveal'
import { ScreenshotFrame } from '../ScreenshotFrame'

/* -------------------------------------------------------------------------- */
/*                             Static content bits                            */
/* -------------------------------------------------------------------------- */

const iconTile =
  'flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.8rem] border border-ink/8 bg-white text-ink shadow-[0_1px_2px_rgba(9,9,11,0.04)] dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-none'

const cardShell =
  'flex h-full flex-col rounded-[1.75rem] border border-ink/8 bg-surface p-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-ink/20 sm:p-6 dark:border-white/10 dark:hover:border-white/25'

const cardTitle = 'text-[1.125rem] font-medium leading-[1.25] tracking-[-0.025em] sm:text-[1.25rem]'

function ChipList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('mt-5 flex flex-wrap gap-1.5', className)}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-ink/10 bg-white/70 px-3 py-1.5 text-[12.5px] font-medium text-muted dark:border-white/10 dark:bg-white/[0.05] dark:text-white/70"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

/* -------------------------------------------------------------------------- */
/*                                  Player                                    */
/* -------------------------------------------------------------------------- */

const playerSpecs = [
  { label: '4K HDR', detail: 'Hardware decoding with crisp HDR output.' },
  { label: 'mpv', detail: 'A proven player engine under the hood.' },
  { label: 'Anime4K', detail: 'Sharpen, De-blur and Denoise shaders.' },
]

function PlayerSpecs() {
  return (
    <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
      {playerSpecs.map((spec) => (
        <div
          key={spec.label}
          className="rounded-[1.15rem] border border-line bg-canvas px-4 py-3.5"
        >
          <p className="text-[13px] font-medium tracking-[-0.01em] text-ink">{spec.label}</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{spec.detail}</p>
        </div>
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*                                 Trackers                                   */
/* -------------------------------------------------------------------------- */

const trackers = [
  { name: 'AniList', logo: '/logos/anilist.png' },
  { name: 'MyAnimeList', logo: '/logos/mal.png' },
  { name: 'Simkl', logo: '/logos/simkl.png' },
  { name: 'MangaBaka', logo: '/logos/mangabaka.png' },
]

function TrackersLogos() {
  return (
    <ul className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-4">
      {trackers.map((tracker) => (
        <li
          key={tracker.name}
          className="flex items-center gap-2.5 rounded-[14px] border border-line bg-canvas px-3 py-2.5"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-line bg-white">
            <img
              src={tracker.logo}
              alt=""
              loading="lazy"
              decoding="async"
              className="logo-img logo-keep h-full w-full object-contain p-1"
            />
          </span>
          <span className="min-w-0 truncate text-[12.5px] font-medium tracking-[-0.015em] text-ink">
            {tracker.name}
          </span>
        </li>
      ))}
    </ul>
  )
}

/* -------------------------------------------------------------------------- */
/*                           Updater + localization                           */
/* -------------------------------------------------------------------------- */

const languages = ['English', 'हिन्दी', '日本語', 'Español', 'Français', 'Português', 'Deutsch', 'العربية']

function UpdaterFacts() {
  return (
    <div className="mt-6 space-y-3">
      <ul className="grid gap-2 sm:grid-cols-2">
        {['In-app GitHub updates', 'Stable by default', 'Opt-in beta channel', 'Install over — library kept'].map(
          (item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 rounded-[14px] border border-line bg-canvas px-3 py-2.5 text-[12.5px] font-medium text-ink"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-canvas">
                <Check className="h-3 w-3" strokeWidth={2.8} aria-hidden="true" />
              </span>
              {item}
            </li>
          ),
        )}
      </ul>
      <div className="rounded-[1.15rem] border border-line bg-canvas p-4">
        <p className="flex items-center gap-2 text-[13px] font-medium text-ink">
          <Languages className="h-4 w-4 text-crimson" aria-hidden="true" />
          Speaks your language
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {languages.map((language) => (
            <span
              key={language}
              className="rounded-full border border-line bg-surface px-2.5 py-1 text-[11.5px] font-medium text-muted"
            >
              {language}
            </span>
          ))}
          <span className="rounded-full px-1.5 py-1 text-[11.5px] font-medium text-faint">+ more</span>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*                                   Bento                                    */
/* -------------------------------------------------------------------------- */

const sourcesSlot = getScreenshot('feature-sources')

export function FeaturesBento() {
  return (
    <section id="features" aria-labelledby="features-title" className="relative pb-20 md:pb-28">
      <div className="wrap">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">The details</span>
          <h2 id="features-title" className="section-title mt-3.5 text-ink">
            Small things, obsessively done.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-muted">
            The features you notice every episode — and the ones you only notice when they&apos;re
            missing from every other app.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {/* Player + Anime4K */}
          <Reveal className="min-w-0 md:col-span-2 lg:col-span-7">
            <article className={cardShell}>
              <div className="flex items-center gap-2.5">
                <span className={iconTile}>
                  <MonitorPlay className="h-[17px] w-[17px]" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h3 className={cardTitle}>4K HDR playback, powered by mpv</h3>
              </div>
              <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                Hardware decoding, crisp HDR output and Anime4K shaders built in. Switch on{' '}
                <span className="font-semibold text-ink">Sharpen</span>,{' '}
                <span className="font-semibold text-ink">De-blur</span> or{' '}
                <span className="font-semibold text-ink">Denoise</span> for cleaner line art and less banding —
                tuned per device, even when you&apos;re upscaling a 720p source.
              </p>
              <PlayerSpecs />
            </article>
          </Reveal>

          {/* Downloads */}
          <Reveal className="min-w-0 md:col-span-1 lg:col-span-5" delay={80}>
            <article className={cardShell}>
              <div className="flex items-center gap-2.5">
                <span className={iconTile}>
                  <Download className="h-[17px] w-[17px]" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h3 className={cardTitle}>Start it. Lock your phone. Walk away.</h3>
              </div>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                Queue episodes in 1080p or 4K and let background downloads finish on their own. Segments are
                stitched into one clean offline file — and after a reinstall, your downloads can come back.
              </p>
              <ChipList
                items={['Background queue', '1080p & 4K', 'Segments stitched into one file', 'Restorable after reinstall']}
              />
            </article>
          </Reveal>

          {/* Watch Party */}
          <Reveal className="min-w-0 md:col-span-1 lg:col-span-5" delay={60}>
            <article className={cardShell}>
              <div className="flex items-center gap-2.5">
                <span className={iconTile}>
                  <MessagesSquare className="h-[17px] w-[17px]" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h3 className={cardTitle}>Watch Party, across the couch or the country</h3>
              </div>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                Open a room, share the invite, and keep playback in sync while you talk in the same
                place. Pause, seek and react together.
              </p>
              <ChipList items={['Synced playback', 'Chat in the same room', 'Pause, seek & react together']} />
            </article>
          </Reveal>

          {/* Subtitles */}
          <Reveal className="min-w-0 md:col-span-1 lg:col-span-4" delay={120}>
            <article className={cardShell}>
              <div className="flex items-center gap-2.5">
                <span className={iconTile}>
                  <Captions className="h-[17px] w-[17px]" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h3 className={cardTitle}>Subtitles that look like they belong</h3>
              </div>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                Styled subtitles with controls for font, size, colour and background, plus
                multi-language tracks and translation.
              </p>
            </article>
          </Reveal>

          {/* Incognito */}
          <Reveal className="min-w-0 md:col-span-1 lg:col-span-3" delay={160}>
            <article className="flex h-full flex-col rounded-[1.75rem] border border-white/10 bg-[#09090b] p-5 text-white shadow-[0_34px_80px_-44px_rgba(9,9,11,0.8)] transition-transform duration-300 hover:-translate-y-0.5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.8rem] bg-white text-[#09090b]">
                  <EyeOff className="h-[17px] w-[17px]" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h3 className={cardTitle}>Incognito Mode</h3>
              </div>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-white/65">
                One switch pauses watch history, tracker scrobbling and Discord presence — for the
                session, or until you turn it back off.
              </p>
              <ul className="mt-5 space-y-2">
                {['Watch history paused', 'Tracker scrobbling paused', 'Discord presence hidden'].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[13px] font-medium text-white/75">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* Trackers */}
          <Reveal className="min-w-0 md:col-span-2 lg:col-span-7" delay={60}>
            <article className={cardShell}>
              <div className="flex items-center gap-2.5">
                <span className={iconTile}>
                  <Sparkles className="h-[17px] w-[17px]" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h3 className={cardTitle}>Every list, scrobbled on its own</h3>
              </div>
              <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                Connect AniList, MyAnimeList, Simkl or MangaBaka once and Zangetsu updates them when
                you finish an episode or chapter. Optional cloud sync carries your library to a new
                device.
              </p>
              <div className="mt-6 flex flex-1 items-center">
                <TrackersLogos />
              </div>
            </article>
          </Reveal>

          {/* Updater + localization */}
          <Reveal className="min-w-0 md:col-span-2 lg:col-span-5" delay={120}>
            <article className={cardShell}>
              <div className="flex items-center gap-2.5">
                <span className={iconTile}>
                  <RefreshCw className="h-[17px] w-[17px]" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h3 className={cardTitle}>Always current. Always yours.</h3>
              </div>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                Zangetsu updates itself straight from GitHub Releases — stable by default, with an
                opt-in beta channel. Installing over your current version keeps your library intact.
              </p>
              <UpdaterFacts />
            </article>
          </Reveal>

          {/* Sources — real screenshot slot */}
          <Reveal className="min-w-0 md:col-span-2 lg:col-span-7" delay={60}>
            <article className={cardShell}>
              <div className="grid flex-1 items-center gap-6 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className={iconTile}>
                      <Layers className="h-[17px] w-[17px]" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <h3 className={cardTitle}>Bring your own sources</h3>
                  </div>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                    Zangetsu ships with zero sources by design. Add repositories under{' '}
                    <span className="font-semibold text-ink">Settings → Sources</span> — pick an
                    ecosystem, paste the URL and install what you want to watch or read.
                  </p>
                  <ChipList
                    items={['Zangetsu JS', 'CloudStream .cs3', 'Aniyomi', 'Mihon', 'LNReader']}
                  />
                  <Link
                    to="/guide#sources"
                    className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent-ink"
                  >
                    How sources work
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
                <div className="mx-auto w-full max-w-[190px] sm:ml-auto sm:mr-0">
                  <ScreenshotFrame slot={sourcesSlot} caption={false} className="w-full" />
                </div>
              </div>
            </article>
          </Reveal>

          {/* Reading & discovery */}
          <Reveal className="min-w-0 md:col-span-2 lg:col-span-5" delay={120}>
            <article className={cardShell}>
              <div className="flex items-center gap-2.5">
                <span className={iconTile}>
                  <BookOpen className="h-[17px] w-[17px]" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h3 className={cardTitle}>Read beyond the credits</h3>
              </div>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                Manga and Light Novel readers live in the same library as your watchlist, with
                translation and discovery tools that keep the next chapter close.
              </p>
              <ul className="mt-5 grid gap-2">
                {[
                  { icon: BookOpen, label: 'Manga & Light Novel readers' },
                  { icon: Languages, label: 'Online manga translation' },
                  { icon: Bell, label: 'Episode notifications' },
                  { icon: CalendarDays, label: 'Release schedule calendar' },
                ].map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-[14px] border border-line bg-canvas px-3 py-2.5 text-[12.5px] font-medium text-ink"
                  >
                    <item.icon className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
