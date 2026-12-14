import { dateKeyOf, todayKey, weekAheadKey } from './clock'
import { data } from './trayzeroData'
import type { Context, Item, ItemStatus, Project } from './types'

const compareText = (a: string, b: string) => a.localeCompare(b)

const dateOf = (value: string | null) => (value ? dateKeyOf(value) : '')

const byDueDate = (a: Item, b: Item) => dateOf(a.dueAt).localeCompare(dateOf(b.dueAt))
const byCreated = (a: Item, b: Item) => a.createdAt.localeCompare(b.createdAt)
const byCompleted = (a: Item, b: Item) =>
  (b.completedAt ?? b.updatedAt).localeCompare(a.completedAt ?? a.updatedAt)

export const items = data.items

export const contexts: Context[] = [...data.contexts].toSorted((a, b) => a.sortOrder - b.sortOrder)
export const projects: Project[] = [...data.projects].toSorted((a, b) =>
  compareText(a.title, b.title),
)

export const contextById = new Map(contexts.map((context) => [context.id, context]))
export const projectById = new Map(projects.map((project) => [project.id, project]))
export const itemById = new Map(items.map((item) => [item.id, item]))

const itemsWithStatus = (status: ItemStatus) => items.filter((item) => item.status === status)

export const inboxItems = itemsWithStatus('inbox').toSorted(byCreated)
export const nextActionItems = itemsWithStatus('nextAction').toSorted(
  (a, b) => a.projectSortOrder - b.projectSortOrder,
)
export const calendarStatusItems = itemsWithStatus('calendar').toSorted(byDueDate)
export const doneItems = itemsWithStatus('done').toSorted(byCompleted)

export const counts = {
  inbox: inboxItems.length,
  nextAction: nextActionItems.length,
  calendar: calendarStatusItems.length,
  done: doneItems.length,
  projects: projects.length,
  total: items.length,
  contexts: contexts.length,
}

export interface ContextGroup {
  context: Context
  items: Item[]
}

export const nextActionGroups: ContextGroup[] = contexts
  .map((context) => ({
    context,
    items: nextActionItems.filter((item) => item.contextId === context.id),
  }))
  .filter((group) => group.items.length > 0)

export const ungroupedNextActions = nextActionItems.filter((item) => !item.contextId)

/** Non-done items that carry a due date, earliest first. */
export const scheduledItems = items
  .filter((item) => item.dueAt !== null && item.status !== 'done')
  .toSorted(byDueDate)

export const overdueItems = scheduledItems.filter((item) => dateOf(item.dueAt) < todayKey)
export const dueSoonItems = scheduledItems.filter(
  (item) => dateOf(item.dueAt) >= todayKey && dateOf(item.dueAt) <= weekAheadKey,
)

export interface DayGroup {
  dateKey: string
  items: Item[]
}

export const scheduledByDay: DayGroup[] = scheduledItems.reduce<DayGroup[]>((groups, item) => {
  const key = dateKeyOf(item.dueAt ?? '')
  const group = groups.at(-1)
  if (group?.dateKey === key) {
    group.items.push(item)
  } else {
    groups.push({ dateKey: key, items: [item] })
  }
  return groups
}, [])

export const projectItems = (projectId: string) => {
  const statusRank = (item: Item) => (item.status === 'done' ? 1 : 0)
  return items
    .filter((item) => item.projectId === projectId)
    .toSorted((a, b) => statusRank(a) - statusRank(b) || a.projectSortOrder - b.projectSortOrder)
}

export interface ProjectSummary {
  project: Project
  openItems: Item[]
  completedItems: Item[]
}

export const projectSummaries: ProjectSummary[] = projects.map((project) => {
  const projectItemList = projectItems(project.id)
  return {
    project,
    openItems: projectItemList.filter((item) => item.status !== 'done'),
    completedItems: projectItemList.filter((item) => item.status === 'done'),
  }
})

export const recentDoneItems = doneItems.slice(0, 5)

const searchable = (item: Item) => {
  const project = item.projectId ? (projectById.get(item.projectId)?.title ?? '') : ''
  const context = item.contextId ? (contextById.get(item.contextId)?.name ?? '') : ''
  return `${item.title}\n${item.notes ?? ''}\n${project}\n${context}`.toLowerCase()
}

/** Case-insensitive search over title, notes, project, and context. */
export const searchItems = (query: string) => {
  const needle = query.trim().toLowerCase()
  if (!needle) {
    return []
  }
  return items.filter((item) => searchable(item).includes(needle))
}
