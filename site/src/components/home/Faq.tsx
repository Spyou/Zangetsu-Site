import { useId, useState, type ReactNode } from 'react'
import { ArrowUpRight, Plus, Scale } from 'lucide-react'
import { Link } from 'react-router-dom'
import { links } from '../../config/links'
import { cn, externalLinkProps } from '../../lib/ui'
import { Reveal } from '../Reveal'

interface FaqItem {
  question: string
  answer: ReactNode
}

const faqs: FaqItem[] = [
  {
    question: 'Is Zangetsu really free?',
    answer: (
      <>
        Yes — free forever. Zangetsu is fully open source under the{' '}
        <a href={links.github.license} {...externalLinkProps} className="font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:decoration-crimson">
          GPL-3.0 license
        </a>
        , with no ads, no trackers and no telemetry. You don&apos;t need an account to start watching
        or reading; connecting a tracker is optional.
      </>
    ),
  },
  {
    question: 'Does Zangetsu host or stream any content?',
    answer: (
      <>
        No. Zangetsu is a tracking and management tool only — it does not host, provide, distribute
        or maintain streaming content or extensions. The app ships with{' '}
        <span className="font-semibold text-ink">no sources at all</span>; you decide which
        repositories or extensions to add under Settings → Sources. Those are your choice and are
        not endorsed by Zangetsu.
      </>
    ),
  },
  {
    question: 'Which APK should I download?',
    answer: (
      <>
        Grab <span className="font-mono text-[0.85em] font-semibold text-ink">arm64-v8a</span> for
        nearly every modern phone. Choose{' '}
        <span className="font-mono text-[0.85em] font-semibold text-ink">armeabi-v7a</span> for
        older 32-bit devices, or{' '}
        <span className="font-mono text-[0.85em] font-semibold text-ink">universal</span> if
        you&apos;re unsure. On Android TV and TV boxes, use the TV build or the universal APK —
        many boxes are 32-bit, and the arm64 phone build can crash on them.
      </>
    ),
  },
  {
    question: 'Does it work on iPhone, iPad and Apple TV?',
    answer: (
      <>
        Yes. iPhone and iPad builds are distributed through{' '}
        <a href={links.platforms.testflight} {...externalLinkProps} className="font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:decoration-crimson">
          Apple TestFlight
        </a>
        . There&apos;s one catch: iOS can&apos;t load CloudStream, Aniyomi or Mihon plugins — the
        native player, downloads, trackers and Zangetsu&apos;s own JavaScript sources all work.
        Apple TV is in beta, and TestFlight may not include it; signed tvOS builds are attached to
        GitHub Releases. The{' '}
        <Link to="/guide#install" className="font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:decoration-crimson">
          install guide
        </Link>{' '}
        walks through it.
      </>
    ),
  },
  {
    question: 'How do updates work — and will I lose my library?',
    answer: (
      <>
        Zangetsu updates itself straight from GitHub Releases. Stable is the default and a beta
        channel is opt-in. Installing over an older version keeps your data intact, and if you
        reinstall, downloads and progress can be restored. Optional cloud sync carries your library
        to a new device.
      </>
    ),
  },
  {
    question: 'Is my watch history private?',
    answer: (
      <>
        Your history lives on your device. There is no analytics or tracking SDK in the app, and
        nothing is shared unless you connect a tracker yourself. Incognito Mode pauses history,
        scrobbling and Discord presence for a session, so you can watch without leaving a trace.
      </>
    ),
  },
]

function FaqRow({
  item,
  index,
  open,
  onToggle,
  baseId,
}: {
  item: FaqItem
  index: number
  open: boolean
  onToggle: () => void
  baseId: string
}) {
  const buttonId = `${baseId}-faq-button-${index}`
  const panelId = `${baseId}-faq-panel-${index}`

  return (
    <div
      className={cn(
        'rounded-[1.35rem] border transition-colors duration-300',
        open
          ? 'border-ink/15 bg-surface dark:border-white/20 dark:bg-white/[0.06]'
          : 'border-ink/8 bg-surface/60 hover:border-ink/20 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/20',
      )}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center gap-4 rounded-[1.35rem] px-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson sm:px-6"
        >
          <span
            className={cn(
              'hidden font-mono text-[11px] font-medium tabular-nums transition-colors sm:inline',
              open ? 'text-crimson' : 'text-faint',
            )}
            aria-hidden="true"
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="flex-1 text-[0.9875rem] font-medium tracking-[-0.018em] text-ink sm:text-[1.0625rem]">
            {item.question}
          </span>
          <span
            className={cn(
              'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
              open ? 'rotate-45 border-crimson bg-crimson text-white' : 'border-ink/15 text-muted dark:border-white/15',
            )}
            aria-hidden="true"
          >
            <Plus className="h-4 w-4" strokeWidth={2.2} />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 text-[0.9375rem] leading-relaxed text-muted sm:pl-[3.4rem] sm:pr-14 sm:pb-6">
            {item.answer}
          </div>
        </div>
      </div>
    </div>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-14 md:py-28">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Left heading */}
          <Reveal>
            <span className="eyebrow">FAQ</span>
            <h2 id="faq-title" className="section-title mt-3.5 text-ink">
              Questions, answered.
            </h2>
            <p className="mt-4 max-w-sm text-[1.0625rem] leading-relaxed text-muted">
              Everything people ask before their first install. Still stuck? The community is quick
              to help.
            </p>
            <div className="mt-6 flex gap-2 sm:mt-7 sm:flex-wrap sm:gap-2.5">
              <a
                href={links.community.discord}
                {...externalLinkProps}
                className="group inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-ink/20 bg-canvas px-4 sm:px-5 text-sm font-medium text-ink transition-colors hover:border-ink/45 hover:bg-surface dark:border-white/20 dark:hover:border-white/45"
              >
                Ask on Discord
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <Link
                to="/guide"
                className="group inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-ink/20 bg-canvas px-4 sm:px-5 text-sm font-medium text-ink transition-colors hover:border-ink/45 hover:bg-surface dark:border-white/20 dark:hover:border-white/45"
              >
                Setup guide
              </Link>
            </div>
          </Reveal>

          {/* Accordion */}
          <Reveal delay={80}>
            <div className="space-y-2.5">
              {faqs.map((item, index) => (
                <FaqRow
                  key={item.question}
                  item={item}
                  index={index}
                  baseId={baseId}
                  open={openIndex === index}
                  onToggle={() => setOpenIndex((current) => (current === index ? null : index))}
                />
              ))}
            </div>
          </Reveal>
        </div>

        {/* Legal disclaimer */}
        <Reveal className="mt-10 md:mt-20" delay={60}>
          <div className="relative overflow-hidden rounded-[2rem] border border-ink/8 bg-surface p-6 dark:border-white/10 sm:p-8 md:p-10">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-8 select-none font-serif text-[150px] leading-none text-crimson/[0.055]"
            >
              斬
            </span>
            <div className="relative flex flex-col gap-7 lg:flex-row lg:gap-12">
              <div className="max-w-sm lg:shrink-0">
                <span className="flex h-11 w-11 items-center justify-center rounded-[0.85rem] border border-ink/8 bg-white text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
                  <Scale className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-5 text-[13px] font-medium text-faint">Legal disclaimer</p>
                <h3 className="mt-1.5 text-[1.65rem] font-medium leading-[1.15] tracking-[-0.028em] text-ink md:text-[2rem]">
                  A tracking &amp; management tool — nothing more.
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                  Zangetsu does not host, provide, distribute or maintain streaming content or
                  extensions. Read this before you use it.
                </p>
              </div>

              <ul className="grid flex-1 gap-3 sm:grid-cols-1">
                {[
                  {
                    title: 'User responsibility',
                    body: 'You are solely responsible for how you use the app and for any third-party services or extensions you choose to interact with, and you must comply with all applicable laws, copyright and intellectual property rights.',
                  },
                  {
                    title: 'No liability',
                    body: 'The developer of Zangetsu disclaims all liability for misuse, legal issues or violations arising from your actions. Legal concerns about third-party services or extensions must be directed to their creators, not Zangetsu.',
                  },
                  {
                    title: 'Services',
                    body: 'Zangetsu integrates only with the official APIs of supported services. Third-party extensions are the responsibility of their creators, not the Zangetsu developer.',
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-3.5 sm:rounded-[1.25rem] sm:border sm:border-ink/8 sm:bg-white sm:p-5 sm:dark:border-white/10 sm:dark:bg-white/[0.04]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" aria-hidden="true" />
                    <div>
                      <p className="text-[0.9375rem] font-medium tracking-[-0.015em] text-ink">{item.title}</p>
                      <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted sm:text-[0.9375rem]">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-7 flex flex-col gap-3 border-t border-line pt-5 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
              <p>
                Zangetsu is free software, licensed under{' '}
                <a href={links.github.license} {...externalLinkProps} className="font-medium text-muted underline decoration-line-strong underline-offset-4 hover:text-ink">
                  GNU GPL-3.0
                </a>
                . No warranty is provided, to the extent permitted by law.
              </p>
              <a href={links.github.repo} {...externalLinkProps} className="shrink-0 font-medium text-muted transition-colors hover:text-ink">
                Read the source ↗
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
