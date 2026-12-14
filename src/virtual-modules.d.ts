declare module 'virtual:trayzero-data' {
  import type { TrayzeroData } from './data/types'

  /** file name of the export that was picked from `data/` */
  export const dataFileName: string
  const data: TrayzeroData
  export default data
}
