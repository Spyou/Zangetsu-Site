import { links } from '../config/links'
import {
  FALLBACK_DESKTOP,
  FALLBACK_RELEASE_DATA,
  FALLBACK_RELEASES,
  FALLBACK_STATS,
  type DesktopRelease,
  type ReleaseAsset,
  type ReleaseData,
  type ReleaseInfo,
  type RepoStats,
} from '../config/releases'

const CACHE_KEY = 'zangetsu:github:v2'
const CACHE_TTL_MS = 10 * 60 * 1000
const REQUEST_TIMEOUT_MS = 9000

interface GitHubAsset {
  name?: string
  size?: number
  browser_download_url?: string
}

interface GitHubRelease {
  tag_name?: string
  name?: string | null
  body?: string | null
  published_at?: string | null
  created_at?: string | null
  html_url?: string
  draft?: boolean
  prerelease?: boolean
  assets?: GitHubAsset[]
}

interface GitHubRepo {
  stargazers_count?: number
  forks_count?: number
  open_issues_count?: number
}

interface CacheShape extends ReleaseData {
  savedAt: number
}

function stripMarkdown(input: string): string {
  return input
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/(\*\*|__|~~|`|\*|_)/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Pulls the first real paragraph out of a GitHub release body as a summary. */
export function summarizeReleaseBody(body: string | null | undefined, fallback = ''): string {
  if (!body) return fallback

  const paragraphs: string[] = []
  let current: string[] = []

  const flush = () => {
    if (current.length) {
      paragraphs.push(current.join(' '))
      current = []
    }
  }

  for (const rawLine of body.replace(/\r/g, '').split('\n')) {
    const line = rawLine.trim()
    if (!line) {
      flush()
      continue
    }
    if (/^#{1,6}\s/.test(line) || /^[-*+]\s/.test(line) || /^\d+\.\s/.test(line) || /^[>|]/.test(line)) {
      flush()
      continue
    }
    if (/^\*\*Zangetsu[^*]*\*\*$/i.test(line) || /^!\[/.test(line)) continue
    current.push(line)
  }
  flush()

  const pick = paragraphs.map(stripMarkdown).find((p) => p.length > 45) ?? stripMarkdown(body)
  if (!pick) return fallback
  if (pick.length <= 210) return pick
  const cut = pick.slice(0, 207)
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), 160)).trim()}…`
}

/** Pulls up to two meaningful section headings (Player, Fixes…) from a release body. */
export function extractHighlights(body: string | null | undefined): string[] {
  if (!body) return []
  const skip = /^(downloads?|known issues?|install(ation)?|checksums?|notes?)$/i
  const found: string[] = []
  for (const line of body.replace(/\r/g, '').split('\n')) {
    const match = /^#{2,4}\s+(.+?)\s*#*$/.exec(line.trim())
    if (!match) continue
    const title = stripMarkdown(match[1])
    if (!title || title.length > 24 || skip.test(title) || found.includes(title)) continue
    found.push(title)
    if (found.length === 2) break
  }
  return found
}

function mapAssets(assets: GitHubAsset[] | undefined): ReleaseAsset[] {
  return (assets ?? [])
    .filter((asset): asset is Required<Pick<GitHubAsset, 'name' | 'browser_download_url'>> & GitHubAsset =>
      Boolean(asset.name && asset.browser_download_url),
    )
    .map((asset) => ({
      name: asset.name,
      size: typeof asset.size === 'number' ? asset.size : 0,
      downloadUrl: asset.browser_download_url,
    }))
}

function mapRelease(raw: GitHubRelease, fallback?: ReleaseInfo): ReleaseInfo | null {
  const tag = raw.tag_name?.trim()
  if (!tag) return null
  const version = tag.replace(/^v/i, '')
  const body = raw.body ?? ''
  return {
    tag,
    version,
    name: raw.name?.trim() || `Zangetsu ${version}`,
    publishedAt: raw.published_at || raw.created_at || fallback?.publishedAt || new Date().toISOString(),
    htmlUrl: raw.html_url || `https://github.com/Spyou/Zangetsu/releases/tag/${tag}`,
    summary: summarizeReleaseBody(body, fallback?.summary ?? ''),
    highlights: extractHighlights(body),
    prerelease: Boolean(raw.prerelease),
    assets: mapAssets(raw.assets),
  }
}

function mapDesktopRelease(raw: GitHubRelease): DesktopRelease | null {
  const tag = raw.tag_name?.trim()
  if (!tag) return null
  const version = tag.replace(/^v/i, '')
  return {
    tag,
    version,
    name: raw.name?.trim() || `Zangetsu Desktop ${version}`,
    publishedAt: raw.published_at || raw.created_at || FALLBACK_DESKTOP.publishedAt,
    htmlUrl: raw.html_url || links.github.desktopReleases,
    assets: mapAssets(raw.assets),
  }
}

async function fetchJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!response.ok) throw new Error(`GitHub responded with ${response.status}`)
  return (await response.json()) as T
}

function readCache(): ReleaseData | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CacheShape
    if (!parsed.savedAt || Date.now() - parsed.savedAt > CACHE_TTL_MS) return null
    if (!Array.isArray(parsed.releases) || parsed.releases.length === 0) return null
    return { ...parsed, source: 'cached' }
  } catch {
    return null
  }
}

function writeCache(data: ReleaseData) {
  try {
    const payload: CacheShape = { ...data, savedAt: Date.now() }
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload))
  } catch {
    /* Caching is best-effort only. */
  }
}

/**
 * Fetches releases, repo stats and the Windows desktop release in parallel.
 * Never throws: every failed piece degrades to the static fallback.
 */
export async function loadReleaseData(): Promise<ReleaseData> {
  const cached = readCache()
  if (cached) return cached

  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const [releasesResult, repoResult, desktopResult] = await Promise.allSettled([
      fetchJson<GitHubRelease[]>(links.api.recentReleases, controller.signal),
      fetchJson<GitHubRepo>(links.api.repository, controller.signal),
      fetchJson<GitHubRelease[]>(links.api.desktopReleases, controller.signal),
    ])

    const remoteReleases =
      releasesResult.status === 'fulfilled' && Array.isArray(releasesResult.value)
        ? releasesResult.value
            .filter((release) => !release.draft)
            .map((release) => mapRelease(release))
            .filter((release): release is ReleaseInfo => release !== null)
        : []

    const repo =
      repoResult.status === 'fulfilled' && typeof repoResult.value === 'object' ? repoResult.value : null

    const liveStats: RepoStats | null =
      repo &&
      typeof repo.stargazers_count === 'number' &&
      typeof repo.forks_count === 'number'
        ? {
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            openIssues: typeof repo.open_issues_count === 'number' ? repo.open_issues_count : 0,
          }
        : null

    const stats = liveStats ?? FALLBACK_STATS
    const statsLive = liveStats !== null

    const desktopList =
      desktopResult.status === 'fulfilled' && Array.isArray(desktopResult.value)
        ? desktopResult.value
            .filter((release) => !release.draft && !/engines/i.test(release.tag_name ?? ''))
            .map(mapDesktopRelease)
            .filter((release): release is DesktopRelease => release !== null)
        : []
    const desktop = desktopList[0] ?? FALLBACK_DESKTOP

    if (remoteReleases.length === 0) {
      return { ...FALLBACK_RELEASE_DATA, desktop, stats, statsLive, source: 'fallback' }
    }

    const stable = remoteReleases.filter((release) => !release.prerelease)
    const ordered = stable.length > 0 ? stable : remoteReleases
    const latest = ordered[0]
    const releases = ordered.slice(0, 4)

    const data: ReleaseData = { releases, latest, desktop, stats, statsLive, source: 'live' }
    writeCache(data)
    return data
  } catch {
    return { ...FALLBACK_RELEASE_DATA, source: 'fallback' }
  } finally {
    window.clearTimeout(timer)
  }
}

export type AssetKey = 'arm64' | 'armv7' | 'universal' | 'tv' | 'ios' | 'appleTv' | 'desktopInstaller' | 'desktopPortable'

const ASSET_PATTERNS: Record<AssetKey, RegExp> = {
  arm64: /arm64-v8a\.apk$/i,
  armv7: /armeabi-v7a\.apk$/i,
  universal: /universal\.apk$/i,
  tv: /(?:^|[-_])tv(?:-beta)?\.apk$/i,
  ios: /(?:^|[-_])ios\.ipa$/i,
  appleTv: /(?:apple[-_ ]?tv|tvos)\.ipa$/i,
  desktopInstaller: /\.exe$/i,
  desktopPortable: /\.zip$/i,
}

export interface AssetMatch {
  asset: ReleaseAsset
  release: ReleaseInfo | DesktopRelease
}

/** Finds the newest release that carries a given build variant. */
export function findAsset(
  releases: Array<ReleaseInfo | DesktopRelease>,
  key: AssetKey,
): AssetMatch | null {
  const pattern = ASSET_PATTERNS[key]
  for (const release of releases) {
    const asset = release.assets.find((candidate) => pattern.test(candidate.name))
    if (asset) return { asset, release }
  }
  return null
}

/** Fetches the latest release JSON on demand (e.g. for the install page CTA). */
export function getFallbackReleases(): ReleaseInfo[] {
  return FALLBACK_RELEASES
}

export function formatBytes(bytes: number): string {
  if (!bytes) return ''
  const mb = bytes / (1024 * 1024)
  if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`
  return `${mb.toFixed(1)} MB`
}
