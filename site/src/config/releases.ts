export interface ReleaseAsset {
  name: string
  size: number
  downloadUrl: string
}

export interface ReleaseInfo {
  tag: string
  version: string
  name: string
  publishedAt: string
  htmlUrl: string
  summary: string
  highlights: string[]
  prerelease: boolean
  assets: ReleaseAsset[]
}

export interface RepoStats {
  stars: number
  forks: number
  openIssues: number
}

export interface DesktopRelease {
  tag: string
  version: string
  name: string
  publishedAt: string
  htmlUrl: string
  assets: ReleaseAsset[]
}

export type ReleaseSource = 'loading' | 'live' | 'cached' | 'fallback'

export interface ReleaseData {
  releases: ReleaseInfo[]
  latest: ReleaseInfo
  desktop: DesktopRelease
  stats: RepoStats
  /** False while showing the saved counts instead of GitHub's current ones. */
  statsLive: boolean
  source: ReleaseSource
}

/**
 * Static snapshot used while loading, offline, or when the GitHub API is
 * rate-limited. Download links intentionally point at GitHub Releases rather
 * than guessing at asset filenames.
 */
export const FALLBACK_RELEASES: ReleaseInfo[] = [
  {
    tag: 'v2.3.9',
    version: '2.3.9',
    name: 'Zangetsu 2.3.9',
    publishedAt: '2026-12-27T11:29:28Z',
    htmlUrl: 'https://github.com/Spyou/Zangetsu/releases/tag/v2.3.9',
    summary:
      'A new player screen on Android phones, comments, a new look for Sources, Settings, Downloads and History, and downloads that can come back after a reinstall.',
    highlights: ['Player', 'Comments'],
    prerelease: false,
    assets: [],
  },
  {
    tag: 'v2.3.8.1',
    version: '2.3.8.1',
    name: 'Zangetsu 2.3.8 hotfix',
    publishedAt: '2026-12-11T20:30:31Z',
    htmlUrl: 'https://github.com/Spyou/Zangetsu/releases/tag/v2.3.8.1',
    summary:
      'Fixes for 2.3.8, a new loading screen, and a few small options for the top bars and the player.',
    highlights: ['Fixes'],
    prerelease: false,
    assets: [],
  },
  {
    tag: 'v2.3.8',
    version: '2.3.8',
    name: 'Zangetsu 2.3.8',
    publishedAt: '2026-12-10T19:57:01Z',
    htmlUrl: 'https://github.com/Spyou/Zangetsu/releases/tag/v2.3.8',
    summary:
      'Nuvio plugin support, a native player on iOS and Android, a redesigned Settings, and a lot of polish on the player, Home and Android TV.',
    highlights: ['Player', 'Home'],
    prerelease: false,
    assets: [],
  },
  {
    tag: 'v2.3.7',
    version: '2.3.7',
    name: 'Zangetsu v2.3.7',
    publishedAt: '2026-11-29T20:32:08Z',
    htmlUrl: 'https://github.com/Spyou/Zangetsu/releases/tag/v2.3.7',
    summary:
      'A native Android player with its own buffer and cache settings, new Overview and Episodes pages, a phone remote for Android TV, and account sync for subscribed shows.',
    highlights: ['Android player', 'Android TV'],
    prerelease: false,
    assets: [],
  },
]

export const FALLBACK_DESKTOP: DesktopRelease = {
  tag: 'v2.3.9-beta2',
  version: '2.3.9-beta2',
  name: '2.3.9 Beta 2',
  publishedAt: '2026-12-21T11:42:39Z',
  htmlUrl: 'https://github.com/Spyou/Zangetsu-Desktop/releases',
  assets: [],
}

/** Real counts as of 2026-12-29, shown when GitHub's API is rate-limited or unreachable. */
export const FALLBACK_STATS: RepoStats = { stars: 728, forks: 87, openIssues: 0 }

export const FALLBACK_RELEASE_DATA: ReleaseData = {
  releases: FALLBACK_RELEASES,
  latest: FALLBACK_RELEASES[0],
  desktop: FALLBACK_DESKTOP,
  stats: FALLBACK_STATS,
  statsLive: false,
  source: 'loading',
}
