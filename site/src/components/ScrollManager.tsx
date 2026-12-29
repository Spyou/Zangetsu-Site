import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Section names used by the previous guide, so old shared links still land. */
const LEGACY_ANCHORS: Record<string, string> = {
  // Also used by the legacy /install/ redirect.
  start: 'install',
  watch: 'features',
  playback: 'troubleshooting',
  tv: 'android-tv',
}

interface ScrollState {
  keepScroll?: boolean
}

/**
 * Handles route changes and in-page anchor links (#downloads, /guide#install, /guide#start).
 *
 * Downloads tab clicks update only the query string and pass `state.keepScroll`,
 * so switching platform tabs never yanks the page back to the section heading.
 * Every other navigation — including clicking a platform link whose hash is
 * already in the URL — scrolls to the right place.
 */
export function ScrollManager() {
  const { pathname, hash, key, state } = useLocation()

  useEffect(() => {
    if ((state as ScrollState | null)?.keepScroll) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let timer: number | undefined

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }

    const rawId = decodeURIComponent(hash.slice(1))
    const id =
      pathname.startsWith('/guide') && rawId === 'faq'
        ? 'troubleshooting'
        : (LEGACY_ANCHORS[rawId] ?? rawId)
    const tryScroll = (attempt: number) => {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
        return
      }
      if (attempt < 6) timer = window.setTimeout(() => tryScroll(attempt + 1), 90)
    }

    // Let the new route paint before measuring anchor positions.
    timer = window.setTimeout(() => tryScroll(0), 80)
    return () => window.clearTimeout(timer)
    // `key` changes on every navigation, so re-clicking the same hash still scrolls.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash, key])

  return null
}
