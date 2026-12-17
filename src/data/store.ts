import { createContext, useContext } from 'react'
import type { Selectors } from './selectors'
import type { TrayzeroData } from './types'

export type DataSource = 'bundled' | 'uploaded'

export interface UploadedExport {
  fileName: string
  data: TrayzeroData
}

export interface TrayzeroStore {
  data: TrayzeroData
  /** File name of the loaded export, when one is known. */
  fileName: string | null
  source: DataSource
  /** Whether a real export (bundled or uploaded) is loaded. */
  hasExport: boolean
  selectors: Selectors
  /** Last load failure, shown to the user until dismissed. */
  error: string | null
  loadFile: (file: File) => Promise<void>
  /** Drops the uploaded export and returns to the one embedded at build time. */
  reset: () => void
  dismissError: () => void
}

export const TrayzeroContext = createContext<TrayzeroStore | null>(null)

/** Reads the current export, its selectors, and the load/reset actions. */
export const useTrayzero = () => {
  const store = useContext(TrayzeroContext)
  if (!store) {
    throw new Error('useTrayzero must be used inside DataProvider')
  }
  return store
}

/** Just the derived view models for the current export. */
export const useSelectors = () => useTrayzero().selectors
