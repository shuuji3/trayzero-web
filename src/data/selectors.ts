import { dateKeyOf, todayKey, weekAheadKey } from './clock'
import type { Context, Item, ItemStatus, Project, TrayzeroData } from './types'

const compareText = (a: string, b: string) => a.localeCompare(b)

const dateOf = (value: string | null) => (value ? dateKeyOf(value) : '')

const byDueDate = (a: Item, b: Item) => dateOf(a.dueAt).localeCompare(dateOf(b.dueAt))
const byCreated = (a: Item, b: Item) => a.createdAt.localeCompare(b.createdAt)
const byCompleted = (a: Item, b: Item) =>
  (b.completedAt ?? b.updatedAt).localeCompare(a.completedAt ?? a.updatedAt)

export interface ContextGroup {
  context: Context
  items: Item[]
}

export interface DayGroup {
  dateKey: string
  items: Item[]
}

export interface ProjectSummary {
  project: Project
  openItems: Item[]
  completedItems: Item[]
}

/** Every derived view model the pages read, computed from one export. */
export interface Selectors {
  items: Item[]
  contexts: Context[]
  projects: Project[]
  contextById: Map<string, Context>
  projectById: Map<string, Project>
  itemById: Map<string, Item>
  inboxItems: Item[]
  nextActionItems: Item[]
  calendarStatusItems: Item[]
  doneItems: Item[]
  counts: {
    inbox: number
    nextAction: number
    calendar: number
    done: number
    projects: number
    total: number
    contexts: number
  }
  nextActionGroups: ContextGroup[]
  ungroupedNextActions: Item[]
  scheduledItems: Item[]
  overdueItems: Item[]
  dueSoonItems: Item[]
  scheduledByDay: DayGroup[]
  projectItems: (projectId: string) => Item[]
  projectSummaries: ProjectSummary[]
  recentDoneItems: Item[]
  searchItems: (query: string) => Item[]
  todayKey: string
  weekAheadKey: string
}

/** Derives the page view models from one export; re-run whenever the source changes. */
export const buildSelectors = (data: TrayzeroData): Selectors => {
  const items = data.items

  const contexts: Context[] = [...data.contexts].toSorted((a, b) => a.sortOrder - b.sortOrder)
  const projects: Project[] = [...data.projects].toSorted((a, b) => compareText(a.title, b.title))

  const contextById = new Map(contexts.map((context) => [context.id, context]))
  const projectById = new Map(projects.map((project) => [project.id, project]))
  const itemById = new Map(items.map((item) => [item.id, item]))

  const itemsWithStatus = (status: ItemStatus) => items.filter((item) => item.status === status)

  const inboxItems = itemsWithStatus('inbox').toSorted(byCreated)
  const nextActionItems = itemsWithStatus('nextAction').toSorted(
    (a, b) => a.projectSortOrder - b.projectSortOrder,
  )
  const calendarStatusItems = itemsWithStatus('calendar').toSorted(byDueDate)
  const doneItems = itemsWithStatus('done').toSorted(byCompleted)

  const counts = {
    inbox: inboxItems.length,
    nextAction: nextActionItems.length,
    calendar: calendarStatusItems.length,
    done: doneItems.length,
    projects: projects.length,
    total: items.length,
    contexts: contexts.length,
  }

  const nextActionGroups: ContextGroup[] = contexts
    .map((context) => ({
      context,
      items: nextActionItems.filter((item) => item.contextId === context.id),
    }))
    .filter((group) => group.items.length > 0)

  const ungroupedNextActions = nextActionItems.filter((item) => !item.contextId)

  // non-done items that carry a due date, earliest first
  const scheduledItems = items
    .filter((item) => item.dueAt !== null && item.status !== 'done')
    .toSorted(byDueDate)

  const overdueItems = scheduledItems.filter((item) => dateOf(item.dueAt) < todayKey)
  const dueSoonItems = scheduledItems.filter(
    (item) => dateOf(item.dueAt) >= todayKey && dateOf(item.dueAt) <= weekAheadKey,
  )

  const scheduledByDay: DayGroup[] = scheduledItems.reduce<DayGroup[]>((groups, item) => {
    const key = dateKeyOf(item.dueAt ?? '')
    const group = groups.at(-1)
    if (group?.dateKey === key) {
      group.items.push(item)
    } else {
      groups.push({ dateKey: key, items: [item] })
    }
    return groups
  }, [])

  const projectItems = (projectId: string) => {
    const statusRank = (item: Item) => (item.status === 'done' ? 1 : 0)
    return items
      .filter((item) => item.projectId === projectId)
      .toSorted((a, b) => statusRank(a) - statusRank(b) || a.projectSortOrder - b.projectSortOrder)
  }

  const projectSummaries: ProjectSummary[] = projects.map((project) => {
    const projectItemList = projectItems(project.id)
    return {
      project,
      openItems: projectItemList.filter((item) => item.status !== 'done'),
      completedItems: projectItemList.filter((item) => item.status === 'done'),
    }
  })

  const recentDoneItems = doneItems.slice(0, 5)

  const searchable = (item: Item) => {
    const project = item.projectId ? (projectById.get(item.projectId)?.title ?? '') : ''
    const context = item.contextId ? (contextById.get(item.contextId)?.name ?? '') : ''
    return `${item.title}\n${item.notes ?? ''}\n${project}\n${context}`.toLowerCase()
  }

  // case-insensitive search over title, notes, project, and context
  const searchItems = (query: string) => {
    const needle = query.trim().toLowerCase()
    if (!needle) {
      return []
    }
    return items.filter((item) => searchable(item).includes(needle))
  }

  return {
    items,
    contexts,
    projects,
    contextById,
    projectById,
    itemById,
    inboxItems,
    nextActionItems,
    calendarStatusItems,
    doneItems,
    counts,
    nextActionGroups,
    ungroupedNextActions,
    scheduledItems,
    overdueItems,
    dueSoonItems,
    scheduledByDay,
    projectItems,
    projectSummaries,
    recentDoneItems,
    searchItems,
    todayKey,
    weekAheadKey,
  }
}
