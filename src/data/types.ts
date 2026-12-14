/** Item statuses used by Trayzero; `done` is kept visible but never edited here. */
export type ItemStatus = 'inbox' | 'nextAction' | 'calendar' | 'project' | 'done'

export type Energy = 'low' | 'medium' | 'high'

export interface Context {
  id: string
  name: string
  icon: string
  /** packed argb color from the Trayzero app */
  color: number
  sortOrder: number
}

export interface Area {
  id: string
  name?: string
  color?: number
  sortOrder?: number
}

export interface Project {
  id: string
  title: string
  outcome: string | null
  areaId: string | null
  status: string
  dueAt: string | null
  createdAt: string
  updatedAt: string
  lastReviewedAt: string | null
  sequential: boolean
}

export interface ProjectSection {
  id: string
  projectId?: string
  title?: string
  sortOrder?: number
}

export interface ReferenceSection {
  id: string
  title?: string
}

export interface Tag {
  id: string
  name?: string
  color?: number
}

export interface Attachment {
  id: string
  itemId?: string
  fileName?: string
}

export interface Review {
  id: string
  reviewedAt?: string
}

export interface Item {
  id: string
  title: string
  notes: string | null
  status: ItemStatus
  projectId: string | null
  sectionId: string | null
  areaId: string | null
  contextId: string | null
  dueAt: string | null
  deferUntil: string | null
  waitingOn: string | null
  priority: string | null
  energy: Energy | null
  timeEstimateMinutes: number | null
  isTwoMin: boolean
  isAppointment: boolean
  isAllDay: boolean
  createdAt: string
  updatedAt: string
  completedAt: string | null
  previousStatus: ItemStatus | null
  sortOrder: number
  projectSortOrder: number
  recurrence: string | null
  recurrenceInterval: number
  recurrenceUntil: string | null
  recurrenceCount: number | null
  recurrenceDoneCount: number
  recurrenceByWeekdays: (string | number)[]
  recurrenceMonthlyWeek: string | null
  recurrenceMonthlyWeekday: string | null
  focusedAt: string | null
  referenceSectionId: string | null
  tagIds: string[]
}

export interface TrayzeroData {
  version: number
  exportedAt: string
  contexts: Context[]
  areas: Area[]
  projects: Project[]
  projectSections: ProjectSection[]
  referenceSections: ReferenceSection[]
  tags: Tag[]
  items: Item[]
  attachments: Attachment[]
  reviews: Review[]
}
