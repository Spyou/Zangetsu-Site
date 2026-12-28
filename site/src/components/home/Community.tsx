import { ArrowUpRight, Bug, GitFork, GitPullRequest, Star } from 'lucide-react'
import { links } from '../../config/links'
import { useReleases } from '../../hooks/useReleases'
import { formatCompactNumber } from '../../lib/time'
import { externalLinkProps } from '../../lib/ui'
import { DiscordIcon, GithubIcon, RedditIcon, TelegramIcon } from '../BrandIcons'
import { Reveal } from '../Reveal'

const discordAvatars = [
  { initials: 'R', className: 'bg-[#fafafa] text-[#09090b]' },
  { initials: 'M', className: 'bg-[#dc2626] text-white' },
  { initials: 'K', className: 'bg-[#3f3f46] text-white' },
  { initials: 'A', className: 'bg-[#a1a1aa] text-[#09090b]' },
  { initials: 'S', className: 'bg-[#52525b] text-white' },
]

export function Community() {
  const { stats, source } = useReleases()
  const hasStats = stats !== null

  return (
    <section id="community" aria-labelledby="community-title" className="relative py-20 md:py-28">
      <div className="wrap">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Community</span>
          <h2 id="community-title" className="section-title mt-3.5 text-ink">
            Built in the open, with you.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-muted">
            Zangetsu is shaped by the people who use it. Ask a question, share a fix or just hang
            out — there&apos;s a corner for everyone.
          </p>
        </Reveal>

        <Reveal className="mt-10 md:mt-14" delay={70}>
          <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#09090b] p-3 text-white shadow-[0_50px_110px_-52px_rgba(9,9,11,0.75)] sm:p-4 md:rounded-[2.75rem] md:p-5">
            {/* Atmosphere */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.32),transparent_68%)]"
            />
            <div
              aria-hidden="true"
              className="dot-grid pointer-events-none absolute inset-0 opacity-[0.16] [background-image:radial-gradient(rgba(255,255,255,0.55)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 right-6 select-none font-serif text-[120px] leading-none tracking-[0.08em] text-white/[0.035] md:text-[180px]"
            >
              斬月
            </span>

            <div className="relative grid gap-3 md:grid-cols-12 md:gap-4">
              {/* Discord */}
              <div className="flex flex-col justify-between rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-sm md:col-span-7 md:rounded-[2rem] md:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-white text-[#09090b]">
                      <DiscordIcon className="h-6 w-6" />
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white/65">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#dc2626] opacity-60" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#dc2626]" />
                      </span>
                      Most active
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-[2.25rem] md:text-[2.85rem]">
                    Join the Discord<span className="text-[#f87171]">.</span>
                  </h3>
                  <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-white/60">
                    Release news, setup help and feature chats happen here first. Bring your
                    questions — someone is usually around to help.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex -space-x-2">
                      {discordAvatars.map((avatar) => (
                        <span
                          key={avatar.initials}
                          className={`flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-bold ring-2 ring-[#0d0d10] ${avatar.className}`}
                        >
                          {avatar.initials}
                        </span>
                      ))}
                    </span>
                    <span className="text-xs font-medium text-white/50">A friendly, helpful room</span>
                  </div>
                  <a
                    href={links.community.discord}
                    {...externalLinkProps}
                    className="group inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[0.9375rem] font-medium text-[#09090b] transition-colors duration-200 hover:bg-[#e4e4e7]"
                  >
                    <DiscordIcon className="h-[18px] w-[18px]" />
                    Open Discord
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <div className="flex flex-col justify-between rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-sm md:col-span-5 md:rounded-[2rem] md:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-white text-[#09090b]">
                      <GithubIcon className="h-6 w-6" />
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white/65">
                      <span className="relative flex h-1.5 w-1.5">
                        {hasStats && source !== 'fallback' && (
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#dc2626] opacity-60" />
                        )}
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#dc2626]" />
                      </span>
                      {hasStats ? 'Live repo stats' : 'Open source'}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[1.55rem] font-medium leading-tight tracking-[-0.028em] md:text-[1.85rem]">
                    Spyou/Zangetsu
                  </h3>
                  <p className="mt-2.5 max-w-sm text-[0.9375rem] leading-relaxed text-white/60">
                    Every line is public under GPL-3.0. Star the repo to help others find it, fork
                    it, or send a pull request.
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-2.5">
                    <a
                      href={links.github.stars}
                      {...externalLinkProps}
                      className="group rounded-[16px] border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                    >
                      <span className="flex items-center gap-1.5 text-xs font-medium text-white/50">
                        <Star className="h-3 w-3" aria-hidden="true" />
                        Stars
                      </span>
                      <span className="mt-1.5 block font-display text-[2rem] leading-none">
                        {hasStats ? formatCompactNumber(stats.stars) : 'Star'}
                      </span>
                    </a>
                    <a
                      href={links.github.forks}
                      {...externalLinkProps}
                      className="group rounded-[16px] border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                    >
                      <span className="flex items-center gap-1.5 text-xs font-medium text-white/50">
                        <GitFork className="h-3 w-3" aria-hidden="true" />
                        Forks
                      </span>
                      <span className="mt-1.5 block font-display text-[2rem] leading-none">
                        {hasStats ? formatCompactNumber(stats.forks) : 'Fork'}
                      </span>
                    </a>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={links.github.repo}
                    {...externalLinkProps}
                    className="group inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-[#09090b] transition-colors duration-200 hover:bg-[#e4e4e7]"
                  >
                    <Star className="h-4 w-4" aria-hidden="true" />
                    Star on GitHub
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <span className="text-xs font-medium text-white/45">GPL-3.0 licensed</span>
                </div>
              </div>

              {/* Telegram */}
              <a
                href={links.community.telegram}
                {...externalLinkProps}
                className="group flex flex-col justify-between rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-5 transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.07] md:col-span-4 md:rounded-[1.75rem]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-white text-[#09090b]">
                    <TelegramIcon className="h-[18px] w-[18px]" />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-white/35 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6">
                  <p className="text-[1.05rem] font-medium tracking-[-0.02em]">Telegram channel</p>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-white/60">
                    Release posts and updates, straight to your phone. @ZangetsuStream
                  </p>
                </div>
              </a>

              {/* Reddit */}
              <a
                href={links.community.reddit}
                {...externalLinkProps}
                className="group flex flex-col justify-between rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-5 transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.07] md:col-span-4 md:rounded-[1.75rem]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-white text-[#09090b]">
                    <RedditIcon className="h-[18px] w-[18px]" />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-white/35 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6">
                  <p className="text-[1.05rem] font-medium tracking-[-0.02em]">r/ZangetsuOfficial</p>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-white/60">
                    Setups, recommendations and longer discussions on Reddit.
                  </p>
                </div>
              </a>

              {/* Make it better */}
              <div className="flex flex-col justify-between rounded-[1.5rem] border border-white/10 bg-[linear-gradient(160deg,rgba(220,38,38,0.22),rgba(255,255,255,0.035))] p-5 md:col-span-4 md:rounded-[1.75rem]">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#dc2626] text-white">
                    <GitPullRequest className="h-[18px] w-[18px]" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-[11px] font-medium text-white/65">
                    Contribute
                  </span>
                </div>
                <div className="mt-6">
                  <p className="text-[1.05rem] font-medium tracking-[-0.02em]">Make it better</p>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-white/60">
                    Found a bug or speak another language? Every fix counts.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                    <a
                      href={links.github.newIssue}
                      {...externalLinkProps}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white"
                    >
                      <Bug className="h-3.5 w-3.5" aria-hidden="true" />
                      Report a bug
                    </a>
                    <a
                      href={links.github.contributing}
                      {...externalLinkProps}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white"
                    >
                      Contribute
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
