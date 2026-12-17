import rawData, { dataFileName, hasExport } from 'virtual:trayzero-data'
import { parseExport } from './parse'

/** The export embedded from `data/` at build time; an empty export when the build found none. */
export const bundledData = parseExport(rawData)

/** File name of the bundled export, or `null` when the build found none. */
export const bundledFileName = dataFileName

/** Whether the build embedded a real export from `data/`. */
export const bundledHasExport = hasExport
