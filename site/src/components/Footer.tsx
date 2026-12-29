import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { links } from '../config/links'
import { useReleases } from '../hooks/useReleases'
import { formatReleaseDate } from '../lib/time'
import { externalLinkProps } from '../lib/ui'
import { Brand } from './Brand'
import { DiscordIcon, GithubIcon, RedditIcon, TelegramIcon } from './BrandIcons'

interface FooterLink {
  label: string
  to: string
  external?: boolean
}

const columns: Array<{ title: string; links: FooterLink[] }> = [
  {
    title: 'Download',
    links: [
      { label: 'Android', to: '/?platform=android#downloads' },
      { label: 'Android TV', to: '/?platform=android-tv#downloads' },
      { label: 'iPhone & Apple TV', to: '/?platform=ios#downloads' },
      { label: 'Windows', to: '/?platform=windows#downloads' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Setup guide', to: '/guide' },
      { label: 'Adding sources', to: '/guide#sources' },
      { label: 'Fix playback', to: '/guide#troubleshooting' },
      { label: 'FAQ', to: '/#faq' },
      { label: 'Reset password', to: '/reset-password' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'Features', to: '/#features' },
      { label: 'Changelog', to: '/#changelog' },
      { label: 'Report an issue', to: links.github.issues, external: true },
      { label: 'Contribute', to: links.github.contributing, external: true },
      { label: 'GPL-3.0 license', to: links.github.license, external: true },
    ],
  },
]

const socials = [
  { label: 'Discord', href: links.community.discord, icon: DiscordIcon },
  { label: 'Telegram', href: links.community.telegram, icon: TelegramIcon },
  { label: 'Reddit', href: links.community.reddit, icon: RedditIcon },
  { label: 'GitHub', href: links.github.repo, icon: GithubIcon },
]

const COPYRIGHT_YEAR = new Date().getFullYear()
const linkClass = 'inline-flex min-h-10 items-center gap-1 text-sm sm:min-h-0 text-muted transition-colors hover:text-ink'

export function Footer() {
  const { latest } = useReleases()
  const released = formatReleaseDate(latest.publishedAt)

  return (
    <footer className="border-t border-line bg-canvas">
      <div className="wrap py-12 md:py-20">
        <div className="grid gap-9 lg:gap-12 lg:grid-cols-[1.2fr_1.8fr] lg:gap-20">
          <div>
            <Brand />
            <p className="mt-5 max-w-sm text-[0.9375rem] leading-relaxed text-muted">
              A free, open-source home for anime, movies, TV, manga and light novels. No ads, no trackers,
              and no account needed to start.
            </p>
            <ul className="mt-6 flex gap-2.5">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...externalLinkProps}
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:bg-surface hover:text-ink"
                  >
                    <social.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={latest.htmlUrl}
              {...externalLinkProps}
              className="mt-6 inline-flex flex-wrap items-center gap-x-2 text-sm text-muted transition-colors hover:text-ink"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
              <span className="font-medium text-ink">Version {latest.version}</span>
              {released && <span>Released {released}</span>}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:gap-y-10 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title} className="group last:col-span-2 sm:last:col-span-1">
                <h2 className="text-sm font-semibold text-ink">{column.title}</h2>
                <ul className="mt-2 grid group-last:grid-cols-2 sm:mt-4 sm:group-last:grid-cols-1 sm:gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a href={link.to} {...externalLinkProps} className={linkClass}>
                          {link.label}
                          <ArrowUpRight className="h-3 w-3 text-faint" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link to={link.to} className={linkClass}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-3 md:mt-14 md:gap-5 border-t border-line pt-6 text-xs leading-relaxed text-faint md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl">
            © {COPYRIGHT_YEAR} Krishna Vishwakarma. Zangetsu does not host or provide any content. Sources are
            added by you and belong to their own creators.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start sm:min-h-0 font-medium text-muted transition-colors hover:text-ink md:self-auto"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
