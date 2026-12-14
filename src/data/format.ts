import { dateKeyOf, todayKey, tomorrowKey, yesterdayKey } from './clock'
import type { Energy, Item, ItemStatus } from './types'

const dateTimeFormat = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
})
const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' })
const weekdayDateFormat = new Intl.DateTimeFormat(undefined, {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
})

/** Renders an ISO-like export timestamp, or an em dash when absent. */
export const formatDateTime = (value: string | null | undefined) =>
  value ? dateTimeFormat.format(new Date(value)) : '—'

/** Renders a `YYYY-MM-DD` key. */
export const formatDay = (key: string) => weekdayDateFormat.format(new Date(`${key}T00:00:00`))

/** Renders a full date from a timestamp. */
export const formatDate = (value: string | null | undefined) =>
  value ? dateFormat.format(new Date(value)) : '—'

/** Relative wording for a due timestamp. */
export const formatDue = (value: string) => {
  const key = dateKeyOf(value)
  if (key === todayKey) {
    return 'Today'
  }
  if (key === tomorrowKey) {
    return 'Tomorrow'
  }
  if (key === yesterdayKey) {
    return 'Yesterday'
  }
  return formatDay(key)
}

export const isOverdue = (value: string | null) => value !== null && dateKeyOf(value) < todayKey

export const isToday = (value: string | null) => value !== null && dateKeyOf(value) === todayKey

export const statusLabels: Record<ItemStatus, string> = {
  inbox: 'Inbox',
  nextAction: 'Next',
  calendar: 'Calendar',
  project: 'Project',
  done: 'Done',
}

export type ChipColor =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'error'
  | 'info'
  | 'warning'

export const statusColors: Record<ItemStatus, ChipColor> = {
  inbox: 'info',
  nextAction: 'primary',
  calendar: 'warning',
  project: 'default',
  done: 'success',
}

export const energyLabels: Record<Energy, string> = {
  low: 'Low energy',
  medium: 'Medium energy',
  high: 'High energy',
}

/** `18` -> `18 min`, `90` -> `1 h 30 min`. */
export const formatEstimate = (minutes: number | null) => {
  if (minutes === null || minutes <= 0) {
    return null
  }
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) {
    return `${rest} min`
  }
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const recurrenceLabel = (item: Item) => {
  if (!item.recurrence) {
    return null
  }
  const parts = [item.recurrence]
  if (item.recurrenceInterval > 1) {
    parts.push(`every ${item.recurrenceInterval}`)
  }
  const days = item.recurrenceByWeekdays.map((day) =>
    typeof day === 'number' ? weekdays[day % 7] : day,
  )
  if (days.length > 0) {
    parts.push(`on ${days.join(', ')}`)
  }
  if (item.recurrenceCount !== null) {
    parts.push(`${item.recurrenceDoneCount}/${item.recurrenceCount} done`)
  }
  if (item.recurrenceUntil) {
    parts.push(`until ${formatDate(item.recurrenceUntil)}`)
  }
  return parts.join(' · ')
}

/** Packed argb from Trayzero -> `#rrggbb`. */
export const contextHex = (color: number) =>
  `#${(color >>> 0).toString(16).padStart(8, '0').slice(2)}`
