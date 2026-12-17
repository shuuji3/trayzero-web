declare module 'virtual:trayzero-data' {
  import type { TrayzeroData } from './data/types'

  /** file name of the export that was picked from `data/`, or `null` when none exists */
  export const dataFileName: string | null
  /** whether a real export was found in `data/` */
  export const hasExport: boolean
  const data: TrayzeroData
  export default data
}
