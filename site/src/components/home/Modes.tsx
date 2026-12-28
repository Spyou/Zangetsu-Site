import { BookOpen, BookText, Monitor, Play, Tv } from 'lucide-react'
import { getScreenshot, isPortraitSlot, type ScreenshotId } from '../../config/screenshots'
import { cn } from '../../lib/ui'
import { Reveal } from '../Reveal'
import { ScreenshotFrame } from '../ScreenshotFrame'

function ModeVisual({ screenshot }: { screenshot: ScreenshotId }) {
  const slot = getScreenshot(screenshot)
  const portrait = isPortraitSlot(slot)

  return (
    <div className="flex h-[330px] items-center justify-center overflow-hidden rounded-[1.35rem] border border-ink/8 bg-white p-3 sm:h-[380px] dark:border-white/10 dark:bg-[#111113]">
      {portrait ? (
        <ScreenshotFrame
          slot={slot}
          fitHeight
          caption={false}
          className="h-full max-w-full"
          frameClassName="!border-ink/10 !bg-transparent !shadow-none dark:!border-white/10"
        />
      ) : (
        <ScreenshotFrame
          slot={slot}
          caption={false}
          className="w-full max-w-[560px]"
          frameClassName="!shadow-none"
        />
      )}
    </div>
  )
}

const modes: Array<{
  n: string
  name: string
  icon: typeof Play
  tagline: string
  description: string
  screenshot: ScreenshotId
}> = [
  {
    n: '01',
    name: 'Streaming',
    icon: Play,
    tagline: 'Anime, movies & series',
    description:
      'Search across your sources, pick up mid-episode, and let each title flow into the tracker you already use.',
    screenshot: 'feature-player',
  },
  {
    n: '02',
    name: 'Manga',
    icon: BookOpen,
    tagline: 'Right-to-left & webtoons',
    description:
      'Read right-to-left with crisp pages, progress that never gets lost, and the same calm library around every chapter.',
    screenshot: 'feature-manga',
  },
  {
    n: '03',
    name: 'Light Novels',
    icon: BookText,
    tagline: 'Long-form, made comfortable',
    description:
      'A reader that stays out of the way: comfortable typography, page counts and chapter progress that sync back.',
    screenshot: 'feature-light-novel',
  },
]

const bigScreens: Array<{
  name: string
  icon: typeof Play
  tagline: string
  description: string
  screenshot: ScreenshotId
}> = [
  {
    name: 'Android TV',
    icon: Tv,
    tagline: 'Remote-first at ten feet.',
    description:
      'The TV build switches to a D-pad interface built for the couch. Move with the arrows, hold OK for quick actions and sign in to trackers by QR code.',
    screenshot: 'feature-tv',
  },
  {
    name: 'Windows Desktop',
    icon: Monitor,
    tagline: 'The wide screen on your desk.',
    description:
      'A separate community beta built for keyboard and mouse, with a wide library view, synced trackers and a native desktop window.',
    screenshot: 'feature-desktop',
  },
]

export function Modes() {
  return (
    <section aria-labelledby="modes-title" className="py-20 md:py-28">
      <div className="wrap">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">More than a player</span>
            <h2 id="modes-title" className="section-title mt-3.5 text-ink">
              Three modes. One quiet home.
            </h2>
          </div>
          <p className="max-w-sm text-[1.0625rem] leading-relaxed text-muted md:pb-1.5">
            Zangetsu doesn&apos;t stop at episodes. Switch between video, manga and light novels
            without switching apps or losing your place.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-3">
          {modes.map((mode, index) => (
            <Reveal
              key={mode.name}
              as="article"
              delay={index * 90}
              className="group flex flex-col rounded-[1.75rem] border border-ink/8 bg-surface p-3 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-ink/20 dark:border-white/10 dark:hover:border-white/25"
            >
              <ModeVisual screenshot={mode.screenshot} />
              <div className="flex flex-1 flex-col px-3 pb-4 pt-6 md:px-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[0.8rem] bg-crimson/10 text-crimson dark:bg-crimson/15 dark:text-[#f87171]">
                    <mode.icon
                      className={cn('h-[18px] w-[18px]')}
                      fill={mode.name === 'Streaming' ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[1.375rem] font-medium leading-none tracking-[-0.028em] text-ink">
                    {mode.name}
                  </span>
                  <span className="ml-auto font-mono text-[11px] font-medium text-faint">{mode.n}</span>
                </div>
                <p className="mt-4 text-[13px] font-medium text-accent-ink">{mode.tagline}</p>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{mode.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 border-t border-ink/8 pt-10 dark:border-white/10 md:mt-16 md:pt-12">
          <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Living room &amp; desktop</span>
              <h3 className="section-title-sm mt-3 text-ink">Built for the big screen, too.</h3>
            </div>
            <p className="max-w-md text-[0.9375rem] leading-relaxed text-muted md:pb-1">
              Two more real screens from the same library — Android TV on the wall and the Windows
              desktop beta on your desk.
            </p>
          </Reveal>

          <div className="mt-7 grid gap-5 md:mt-8 md:grid-cols-2">
            {bigScreens.map((screen, index) => (
              <Reveal
                key={screen.name}
                as="article"
                delay={index * 90}
                className="group flex flex-col rounded-[1.75rem] border border-ink/8 bg-surface p-3 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-ink/20 dark:border-white/10 dark:hover:border-white/25"
              >
                <ModeVisual screenshot={screen.screenshot} />
                <div className="flex flex-1 flex-col px-3 pb-4 pt-6 md:px-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[0.8rem] bg-crimson/10 text-crimson dark:bg-crimson/15 dark:text-[#f87171]">
                      <screen.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="text-[1.375rem] font-medium leading-none tracking-[-0.028em] text-ink">
                      {screen.name}
                    </span>
                  </div>
                  <p className="mt-4 text-[13px] font-medium text-accent-ink">{screen.tagline}</p>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">
                    {screen.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
