import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { links } from '../config/links'
import { externalLinkProps } from '../lib/ui'
import { Brand, KanjiMark } from './Brand'
import { ThemeToggle } from './ThemeToggle'

interface FooterLink {
  label: string
  to: string
  external?: boolean
}

const columns: Array<{ title: string; links: FooterLink[] }> = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: '/#features' },
      { label: 'Every surface', to: '/#surfaces' },
      { label: 'Downloads', to: '/#downloads' },
      { label: 'Changelog', to: '/#changelog' },
      { label: 'Setup guide', to: '/guide' },
    ],
  },
  {
    title: 'Platforms',
    links: [
      { label: 'Android', to: '/?platform=android#downloads' },
      { label: 'Android TV', to: '/?platform=android-tv#downloads' },
      { label: 'iOS — TestFlight', to: links.platforms.testflight, external: true },
      { label: 'Apple TV — Beta', to: '/?platform=ios#downloads' },
      { label: 'Windows — Beta', to: '/?platform=windows#downloads' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Setup guide', to: '/guide' },
      { label: 'FAQ', to: '/#faq' },
      { label: 'Reset password', to: '/reset-password' },
      { label: 'GitHub releases', to: links.github.releases, external: true },
      { label: 'Report an issue', to: links.github.issues, external: true },
      { label: 'Contributing', to: links.github.contributing, external: true },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Discord', to: links.community.discord, external: true },
      { label: 'Telegram', to: links.community.telegram, external: true },
      { label: 'Reddit', to: links.community.reddit, external: true },
      { label: 'Star on GitHub', to: links.github.repo, external: true },
      { label: 'GPL-3.0 license', to: links.github.license, external: true },
    ],
  },
]

const COPYRIGHT_YEAR = new Date().getFullYear()

export function Footer() {

  return (
    <footer className="border-t border-line bg-canvas">
      <div className="wrap py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_2fr] lg:gap-16">
          {/* Brand block */}
          <div>
            <div className="flex items-center gap-3">
              <Brand />
              <span className="h-4 w-px bg-line-strong" aria-hidden="true" />
              <KanjiMark />
            </div>
            <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-muted">
              Track. Search. Sync. Organize.
              <br />
              Everything you watch and read, in one calm, open-source home.
            </p>
            <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-line bg-surface p-1 pr-4">
              <ThemeToggle className="h-9 w-9 border-transparent bg-canvas" />
              <span className="text-xs font-medium text-muted">Light &amp; dark theme</span>
            </div>
            <p className="mt-5 max-w-xs text-xs leading-relaxed text-faint">
              Free forever. No ads, no trackers, no account required to start watching or reading.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-[13px] font-medium text-ink">{column.title}</h2>
                <ul className="mt-3.5 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.to}
                          {...externalLinkProps}
                          className="group inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-ink"
                        >
                          {link.label}
                          <ArrowUpRight
                            className="h-3 w-3 text-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <Link
                          to={link.to}
                          className="text-sm text-muted transition-colors hover:text-ink"
                        >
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

        {/* Legal bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-xs text-faint md:flex-row md:items-center md:justify-between">
          <p>
            © {COPYRIGHT_YEAR} Zangetsu · Krishna Vishwakarma. Licensed under{' '}
            <a
              href={links.github.license}
              {...externalLinkProps}
              className="font-medium text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
            >
              GNU GPL-3.0
            </a>
            .
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Open source, always.</span>
            <a
              href={links.github.license}
              {...externalLinkProps}
              className="transition-colors hover:text-ink"
            >
              License
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-ink"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
