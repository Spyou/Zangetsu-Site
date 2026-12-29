/**
 * Source ecosystems and community repositories shown in the Zangetsu guide.
 *
 * Only the Zangetsu official repository is run by the project. Every other
 * entry is a third-party community repository that is not endorsed by
 * Zangetsu and may change or disappear at any time.
 *
 * IMPORTANT: Never invent repository URLs. Only list ones the maintainer has
 * verified, and keep llms.txt in step.
 */

export type RepositoryContent = 'Streaming' | 'Anime' | 'Manga' | 'Light novels' | 'Anime, manga & novels'

export type RepositoryEcosystem =
  | 'Zangetsu JS'
  | 'CloudStream'
  | 'Aniyomi'
  | 'Stremio'
  | 'Nuvio'
  | 'Mihon'
  | 'LNReader'
  | 'Mangayomi'

export type RepositoryMaintainer = 'official' | 'community'

export interface SourceEcosystem {
  id: string
  name: string
  ecosystem: RepositoryEcosystem
  content: RepositoryContent
  logo: string
  /** Monochrome mark needs the light-preserving treatment on dark tiles. */
  keepLogoOnDark?: boolean
  platforms: string
  /** `false` marks ecosystems that do not run on iOS. */
  worksOnIos: boolean
  description: string
}

export const sourceEcosystems: SourceEcosystem[] = [
  {
    id: 'zangetsu-js',
    name: 'Zangetsu JS sources',
    ecosystem: 'Zangetsu JS',
    content: 'Streaming',
    logo: '/favicon.png',
    platforms: 'Android · TV · iOS · Apple TV',
    worksOnIos: true,
    description: 'Zangetsu’s own JavaScript sources. They run everywhere, including iPhone, iPad and Apple TV.',
  },
  {
    id: 'cloudstream',
    name: 'CloudStream extensions',
    ecosystem: 'CloudStream',
    content: 'Streaming',
    logo: '/logos/cloudstream.png',
    platforms: 'Android only',
    worksOnIos: false,
    description: 'Add CloudStream repositories and .cs3 extensions. Not available on iOS.',
  },
  {
    id: 'aniyomi',
    name: 'Aniyomi extensions',
    ecosystem: 'Aniyomi',
    content: 'Anime',
    logo: '/logos/aniyomi.png',
    platforms: 'Android only',
    worksOnIos: false,
    description: 'Bring in Aniyomi repositories and extensions for anime. Not available on iOS.',
  },
  {
    id: 'stremio',
    name: 'Stremio addons',
    ecosystem: 'Stremio',
    content: 'Streaming',
    logo: '/logos/stremio.png',
    platforms: 'Android · iOS',
    worksOnIos: true,
    description:
      'Choose “Add Addon” and paste its manifest URL. Addons can bring catalogues, links and subtitles.',
  },
  {
    id: 'nuvio',
    name: 'Nuvio plugins',
    ecosystem: 'Nuvio',
    content: 'Streaming',
    logo: '/logos/nuvio.png',
    platforms: 'Android · iOS',
    worksOnIos: true,
    description:
      'Paste a repository’s manifest.json URL, then turn on the plugins you want. In beta.',
  },
  {
    id: 'mihon',
    name: 'Mihon extensions',
    ecosystem: 'Mihon',
    content: 'Manga',
    logo: '/logos/mihon.png',
    platforms: 'Android only',
    worksOnIos: false,
    description: 'Load Mihon repositories and extensions for manga reading. Not available on iOS.',
  },
  {
    id: 'lnreader',
    name: 'LNReader plugins',
    ecosystem: 'LNReader',
    content: 'Light novels',
    logo: '/logos/lnreader.png',
    platforms: 'Android · iOS',
    worksOnIos: true,
    description: 'LNReader plugins for light novels, right alongside your video and manga library.',
  },
  {
    id: 'mangayomi',
    name: 'Mangayomi extensions',
    ecosystem: 'Mangayomi',
    content: 'Anime, manga & novels',
    logo: '/logos/mangayomi.png',
    platforms: 'Android · iOS',
    worksOnIos: true,
    description:
      'One repository format that covers watching and reading.',
  },
]

export interface RepositoryEntry {
  id: string
  name: string
  content: RepositoryContent
  ecosystem: RepositoryEcosystem
  maintainer: RepositoryMaintainer
  /** Verified repository URL, pasted into the app as is. */
  url: string
  /** Public label, e.g. the maintainer's name. */
  owner: string
}

export const repositories: RepositoryEntry[] = [
  {
    id: 'zangetsu-official',
    name: 'Zangetsu (official)',
    content: 'Streaming',
    ecosystem: 'Zangetsu JS',
    maintainer: 'official',
    owner: 'Project',
    url: 'https://raw.githubusercontent.com/Spyou/zangetsu-providers/main/index.json',
  },
  {
    id: 'spyhell',
    name: 'Spyhell',
    content: 'Streaming',
    ecosystem: 'Zangetsu JS',
    maintainer: 'community',
    owner: 'Spyhell',
    url: 'https://raw.githubusercontent.com/Spyhell/zangetsu-experiment-repo/main/index.json',
  },
  {
    id: 'mewtwo',
    name: 'Mewtwo',
    content: 'Streaming',
    ecosystem: 'Zangetsu JS',
    maintainer: 'community',
    owner: 'Mewtwo',
    url: 'https://raw.githubusercontent.com/MewtwoOP1/Zangetsu-repo/main/index.json',
  },
  {
    id: 'phisher',
    name: 'Phisher',
    content: 'Streaming',
    ecosystem: 'CloudStream',
    maintainer: 'community',
    owner: 'Phisher',
    url: 'https://raw.githubusercontent.com/phisher98/cloudstream-extensions-phisher/refs/heads/builds/repo.json',
  },
  {
    id: 'cncverse',
    name: 'CNCVerse',
    content: 'Streaming',
    ecosystem: 'CloudStream',
    maintainer: 'community',
    owner: 'CNCVerse',
    url: 'https://raw.githubusercontent.com/NivinCNC/CNCVerse-Cloud-Stream-Extension/refs/heads/builds/CNC.json',
  },
  {
    id: 'yuzono-anime',
    name: 'yuzono anime-repo',
    content: 'Anime',
    ecosystem: 'Aniyomi',
    maintainer: 'community',
    owner: 'yuzono',
    url: 'https://raw.githubusercontent.com/yuzono/anime-repo/repo',
  },
  {
    id: 'keiyoushi',
    name: 'Keiyoushi',
    content: 'Manga',
    ecosystem: 'Mihon',
    maintainer: 'community',
    owner: 'Keiyoushi',
    url: 'https://github.com/keiyoushi/extensions/raw/repo/index.pb',
  },
  {
    id: 'lnreader-plugins',
    name: 'LNReader plugins',
    content: 'Light novels',
    ecosystem: 'LNReader',
    maintainer: 'community',
    owner: 'LNReader',
    url: 'https://raw.githubusercontent.com/LNReader/lnreader-plugins/plugins/v3.0.0/.dist/plugins.min.json',
  },
]

export const repositoryDisclaimer =
  'Only the Zangetsu official repository is run by the project. Community repositories are third-party, are not endorsed by Zangetsu, and may change or disappear at any time.'
