const toDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

const addDays = (date: Date, days: number) => {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

const now = new Date()

/** Local calendar day of the current session, as `YYYY-MM-DD`. */
export const todayKey = toDateKey(now)
export const tomorrowKey = toDateKey(addDays(now, 1))
export const weekAheadKey = toDateKey(addDays(now, 7))
export const yesterdayKey = toDateKey(addDays(now, -1))

/** `2026-12-19T09:00:00.000` -> `2026-12-19` */
export const dateKeyOf = (value: string) => value.slice(0, 10)
