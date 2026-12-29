import { createContext } from 'react'
import type { ReleaseData } from '../config/releases'

export const ReleasesContext = createContext<ReleaseData | null>(null)
