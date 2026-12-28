/**
 * Source ecosystems and community repositories shown in the Zangetsu guide.
 *
 * Only the Zangetsu official repository is run by the project. Every other
 * entry is a third-party community repository that is not endorsed by
 * Zangetsu and may change or disappear at any time.
 *
 * IMPORTANT: Never invent repository URLs. Open a `url` value only after the
 * maintainer has verified it; until then keep `url: null` with its TODO note.
 */

export type RepositoryContent = 'Streaming' | 'Anime' | 'Manga' | 'Light novels'

export type RepositoryEcosystem = 'Zangetsu JS' | 'CloudStream' | 'Aniyomi' | 'Mihon' | 'LNReader'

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
    logo: '/logos/zangetsu.png',
    platforms: 'Android · TV · iOS · Apple TV',
    worksOnIos: true,
    description:
      'Zangetsu’s own JavaScript sources. The only ecosystem that runs everywhere, including iPhone, iPad and Apple TV.',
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
    platforms: 'Light novels',
    worksOnIos: false,
    description: 'LNReader plugins for light novels, right alongside your video and manga library.',
  },
]

export interface RepositoryEntry {
  id: string
  name: string
  content: RepositoryContent
  ecosystem: RepositoryEcosystem
  maintainer: RepositoryMaintainer
  /** Verified repository URL, or `null` while the TODO below is unresolved. */
  url: string | null
  /** Public label, e.g. the maintainer's name. */
  owner: string
  /** TODO note that travels with every unverified URL. */
  todo?: string
}

export const repositories: RepositoryEntry[] = [
  {
    id: 'zangetsu-official',
    name: 'Zangetsu (official)',
    content: 'Streaming',
    ecosystem: 'Zangetsu JS',
    maintainer: 'official',
    owner: 'Project',
    url: null,
    todo: 'TODO: add the verified URL for the official Zangetsu repository.',
  },
  {
    id: 'spyhell',
    name: 'Spyhell',
    content: 'Streaming',
    ecosystem: 'Zangetsu JS',
    maintainer: 'community',
    owner: 'Spyhell',
    url: null,
    todo: 'TODO: add the verified URL for the Spyhell repository.',
  },
  {
    id: 'mewtwo',
    name: 'Mewtwo',
    content: 'Streaming',
    ecosystem: 'Zangetsu JS',
    maintainer: 'community',
    owner: 'Mewtwo',
    url: null,
    todo: 'TODO: add the verified URL for the Mewtwo repository.',
  },
  {
    id: 'phisher',
    name: 'Phisher',
    content: 'Streaming',
    ecosystem: 'CloudStream',
    maintainer: 'community',
    owner: 'Phisher',
    url: null,
    todo: 'TODO: add the verified URL for the Phisher repository.',
  },
  {
    id: 'cncverse',
    name: 'CNCVerse',
    content: 'Streaming',
    ecosystem: 'CloudStream',
    maintainer: 'community',
    owner: 'CNCVerse',
    url: null,
    todo: 'TODO: add the verified URL for the CNCVerse repository.',
  },
  {
    id: 'yuzono-anime',
    name: 'yuzono anime-repo',
    content: 'Anime',
    ecosystem: 'Aniyomi',
    maintainer: 'community',
    owner: 'yuzono',
    url: null,
    todo: 'TODO: add the verified URL for the yuzono anime-repo repository.',
  },
  {
    id: 'keiyoushi',
    name: 'Keiyoushi',
    content: 'Manga',
    ecosystem: 'Mihon',
    maintainer: 'community',
    owner: 'Keiyoushi',
    url: null,
    todo: 'TODO: add the verified URL for the Keiyoushi repository.',
  },
  {
    id: 'lnreader-plugins',
    name: 'LNReader plugins',
    content: 'Light novels',
    ecosystem: 'LNReader',
    maintainer: 'community',
    owner: 'LNReader',
    url: null,
    todo: 'TODO: add the verified URL for the LNReader plugins repository.',
  },
]

export const repositoryDisclaimer =
  'Only the Zangetsu official repository is run by the project. Community repositories are third-party, are not endorsed by Zangetsu, and may change or disappear at any time.'
