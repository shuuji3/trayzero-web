import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { parseExport } from './parse'
import { buildSelectors } from './selectors'
import {
  TrayzeroContext,
  type TrayzeroStore,
  type UploadedExport,
} from './store'
import { bundledData, bundledFileName, bundledHasExport } from './trayzeroData'
import type { TrayzeroData } from './types'

const storageKey = 'trayzero-web:uploaded-export'
const maxFileBytes = 20 * 1024 * 1024

const readUploadedExport = (): UploadedExport | null => {
  try {
    const raw = window.localStorage.getItem(storageKey)
    if (!raw) {
      return null
    }
    const stored = JSON.parse(raw) as { fileName?: unknown; data?: unknown }
    if (typeof stored.fileName !== 'string') {
      return null
    }
    return { fileName: stored.fileName, data: parseExport(stored.data) }
  } catch {
    return null
  }
}

const storeUploadedExport = (uploaded: UploadedExport): string | null => {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(uploaded))
    return null
  } catch {
    return 'This export is too large to keep in this browser; it is loaded for this tab only.'
  }
}

const clearUploadedExport = () => {
  try {
    window.localStorage.removeItem(storageKey)
  } catch {
    // storage is unavailable; the in-memory upload is still cleared
  }
}

/** Holds the export the app is reading: bundled at build time, or uploaded in the browser. */
export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [uploaded, setUploaded] = useState(readUploadedExport)
  const [error, setError] = useState<string | null>(null)

  const loadFile = useCallback(async (file: File) => {
    if (!file.name.toLowerCase().endsWith('.json')) {
      setError(`${file.name} is not a .json file.`)
      return
    }
    if (file.size > maxFileBytes) {
      setError(`${file.name} is larger than 20 MB.`)
      return
    }

    let data: TrayzeroData
    try {
      data = parseExport(JSON.parse(await file.text()))
    } catch (cause) {
      const reason = cause instanceof Error ? cause.message : 'invalid json'
      setError(`Could not load ${file.name}: ${reason}`)
      return
    }

    const next = { fileName: file.name, data }
    setUploaded(next)
    setError(storeUploadedExport(next))
  }, [])

  const reset = useCallback(() => {
    clearUploadedExport()
    setUploaded(null)
    setError(null)
  }, [])

  const dismissError = useCallback(() => setError(null), [])

  const data = uploaded?.data ?? bundledData
  const selectors = useMemo(() => buildSelectors(data), [data])

  const value = useMemo<TrayzeroStore>(
    () => ({
      data,
      fileName: uploaded?.fileName ?? bundledFileName,
      source: uploaded ? 'uploaded' : 'bundled',
      hasExport: uploaded !== null || bundledHasExport,
      selectors,
      error,
      loadFile,
      reset,
      dismissError,
    }),
    [data, uploaded, selectors, error, loadFile, reset, dismissError],
  )

  return <TrayzeroContext.Provider value={value}>{children}</TrayzeroContext.Provider>
}
