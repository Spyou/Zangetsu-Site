import { useEffect, useState, type ReactNode } from 'react'
import { FALLBACK_RELEASE_DATA, type ReleaseData } from '../config/releases'
import { loadReleaseData } from '../lib/github'
import { ReleasesContext } from './releases-context'

export function ReleasesProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<ReleaseData>(FALLBACK_RELEASE_DATA)

  useEffect(() => {
    let active = true
    loadReleaseData()
      .then((next) => {
        if (active) setData(next)
      })
      .catch(() => {
        if (active) setData((current) => ({ ...current, source: 'fallback' }))
      })
    return () => {
      active = false
    }
  }, [])

  return <ReleasesContext.Provider value={data}>{children}</ReleasesContext.Provider>
}
