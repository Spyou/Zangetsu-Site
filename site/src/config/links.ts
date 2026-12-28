/**
 * Every external destination used by zangetsu.online lives here.
 *
 * Verification notes (checked December 2026):
 * - Discord invite, Telegram channel, Reddit and GitHub links come from the
 *   official Spyou/Zangetsu README.
 * - TestFlight public link resolves to "Join the Zangetsu beta - TestFlight - Apple".
 * - Supabase Cloud/VPS public auth config lives in src/config/auth.ts.
 *
 * TODO: If the community moves, update the URLs in this file only.
 */
export const links = {
  site: 'https://zangetsu.online',

  github: {
    repo: 'https://github.com/Spyou/Zangetsu',
    releases: 'https://github.com/Spyou/Zangetsu/releases',
    latestRelease: 'https://github.com/Spyou/Zangetsu/releases/latest',
    issues: 'https://github.com/Spyou/Zangetsu/issues',
    newIssue: 'https://github.com/Spyou/Zangetsu/issues/new/choose',
    contributing: 'https://github.com/Spyou/Zangetsu/blob/main/CONTRIBUTING.md',
    license: 'https://github.com/Spyou/Zangetsu/blob/main/LICENSE',
    stars: 'https://github.com/Spyou/Zangetsu/stargazers',
    forks: 'https://github.com/Spyou/Zangetsu/network/members',
    desktop: 'https://github.com/Spyou/Zangetsu-Desktop',
    desktopReleases: 'https://github.com/Spyou/Zangetsu-Desktop/releases',
    desktopLatest: 'https://github.com/Spyou/Zangetsu-Desktop/releases/latest',
  },

  community: {
    // Verified in the official README — live Discord invite.
    discord: 'https://discord.gg/hey6vz9kg6',
    // Verified in the official README — Telegram channel.
    telegram: 'https://t.me/ZangetsuStream',
    // Canonical subreddit URL (the README's share link resolves here).
    reddit: 'https://www.reddit.com/r/ZangetsuOfficial/',
  },

  platforms: {
    // Verified TestFlight public beta link.
    testflight: 'https://testflight.apple.com/join/vPu4CnyM',
    testflightAppStore: 'https://apps.apple.com/app/testflight/id899247664',
  },

  licenses: {
    gpl3: 'https://www.gnu.org/licenses/gpl-3.0.html',
  },

  api: {
    latestRelease: 'https://api.github.com/repos/Spyou/Zangetsu/releases/latest',
    recentReleases: 'https://api.github.com/repos/Spyou/Zangetsu/releases?per_page=12',
    repository: 'https://api.github.com/repos/Spyou/Zangetsu',
    desktopReleases: 'https://api.github.com/repos/Spyou/Zangetsu-Desktop/releases?per_page=4',
  },

} as const

export type PlatformKey = 'android' | 'android-tv' | 'ios' | 'windows'
