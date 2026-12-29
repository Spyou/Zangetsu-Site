import { Play, Sparkles } from 'lucide-react'
import type { CSSProperties } from 'react'

interface EcosystemItem {
  name: string
  logo?: string
  icon?: typeof Play
}

const ecosystems: EcosystemItem[] = [
  { name: 'AniList', logo: '/logos/anilist.png' },
  { name: 'MyAnimeList', logo: '/logos/mal.png' },
  { name: 'Simkl', logo: '/logos/simkl.png' },
  { name: 'MangaBaka', logo: '/logos/mangabaka.png' },
  { name: 'mpv', icon: Play },
  { name: 'Anime4K', icon: Sparkles },
  { name: 'CloudStream', logo: '/logos/cloudstream.png' },
  { name: 'Aniyomi', logo: '/logos/aniyomi.png' },
  { name: 'Mihon', logo: '/logos/mihon.png' },
  { name: 'LNReader', logo: '/logos/lnreader.png' },
  { name: 'Nuvio', logo: '/logos/nuvio.png' },
  { name: 'Stremio', logo: '/logos/stremio.png' },
  { name: 'Mangayomi', logo: '/logos/mangayomi.png' },
]

function LogoRow({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-start"
      aria-hidden={duplicate ? 'true' : undefined}
      aria-label={duplicate ? undefined : 'Supported trackers, engines and source ecosystems'}
    >
      {ecosystems.map((item) => (
        <li key={item.name} className="group flex w-[6.25rem] shrink-0 flex-col items-center gap-2.5 px-1.5">
          <span className="flex h-[3.25rem] w-[3.25rem] items-center justify-center overflow-hidden rounded-[1.05rem] border border-ink/10 bg-white shadow-[0_1px_2px_rgba(9,9,11,0.05)] transition-transform duration-200 group-hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
            {item.logo ? (
              <img
                src={item.logo}
                alt=""
                width={52}
                height={52}
                loading="lazy"
                decoding="async"
                className="logo-img h-full w-full object-contain p-2.5"
              />
            ) : item.icon ? (
              <item.icon className="h-5 w-5 text-ink" strokeWidth={1.9} aria-hidden="true" />
            ) : null}
          </span>
          <span className="whitespace-nowrap text-[13.5px] font-medium tracking-[-0.012em] text-muted transition-colors duration-200 group-hover:text-ink">
            {item.name}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function EcosystemMarquee() {
  return (
    <section aria-label="Ecosystem and integrations" className="py-6 md:py-16">
      <div className="wrap">
        <p className="text-center text-[1.0625rem] font-medium tracking-[-0.018em] text-ink md:text-[1.1875rem]">
          Works with the trackers, engines &amp; source ecosystems you already use
        </p>
      </div>
      <div className="marquee-wrap mt-7 md:mt-9">
        <div className="marquee" style={{ '--marquee-duration': '44s' } as CSSProperties}>
          <LogoRow />
          <LogoRow duplicate />
        </div>
      </div>
    </section>
  )
}
