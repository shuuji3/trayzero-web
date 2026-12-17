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

/**
 * Validates a parsed Trayzero export and narrows it to `TrayzeroData`.
 * Throws a descriptive error when the shape does not match.
 */
export const parseExport = (value: unknown): TrayzeroData => {
  if (!isRecord(value) || typeof value.version !== 'number') {
    throw new Error('trayzero data export is missing a version')
  }
  for (const key of requiredCollections) {
    if (!Array.isArray(value[key])) {
      throw new Error(`trayzero data export is missing the ${key} collection`)
    }
  }
  return value as unknown as TrayzeroData
}
