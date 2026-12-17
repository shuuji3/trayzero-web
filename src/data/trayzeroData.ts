import rawData, { dataFileName, hasExport } from 'virtual:trayzero-data'
import type { TrayzeroData } from './types'

const requiredCollections = [
  'contexts',
  'areas',
  'projects',
  'projectSections',
  'referenceSections',
  'tags',
  'items',
  'attachments',
  'reviews',
] as const

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

/** The newest Trayzero export, read-only. */
export const data: TrayzeroData = (() => {
  if (!isRecord(rawData) || typeof rawData.version !== 'number') {
    throw new Error('trayzero data export is missing a version')
  }
  for (const key of requiredCollections) {
    if (!Array.isArray(rawData[key])) {
      throw new Error(`trayzero data export is missing the ${key} collection`)
    }
  }
  return rawData as unknown as TrayzeroData
})()

export { dataFileName, hasExport }
