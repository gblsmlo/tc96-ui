'use client'

import { CollectionView } from '@tc96/ui/patterns/collection-view/composition/collection-view/collection-view'
import {
  type CollectionViewInput,
  initialCollectionViewState,
} from '@tc96/ui/patterns/collection-view/core'
import type {
  CollectionViewParts,
  CollectionViewProps,
} from '@tc96/ui/patterns/collection-view/parts'
import { type ReactNode, useMemo, useState } from 'react'
import {
  projectsNoChoice,
  projectsPriorityChoices,
  projectsTasksRowOf,
} from './options'
import { projectsParts } from './projects-parts'
import type { projectsQueueView } from './projects-queue-view'
import type { projectsTasksView } from './projects-tasks-view'
import { projectsViews } from './projects-views'
import type {
  ProjectsQueuePartsOptions,
  ProjectsQueueTask,
  ProjectsQueueView,
  ProjectsQueueViewCounts,
  ProjectsTask,
  ProjectsTasksPartsOptions,
  ProjectsTasksRow,
} from './types'

type ProjectsViews = typeof projectsViews

type ProjectsContext = keyof ProjectsViews

type ProjectsDefinitionOf<
  D extends CollectionViewInput | undefined,
  K extends ProjectsContext,
> = D extends CollectionViewInput ? D : ProjectsViews[K]

type ProjectsContextProps<
  K extends ProjectsContext,
  D extends CollectionViewInput,
  TOptions,
  TRecord,
> = Omit<
  CollectionViewProps<D, TOptions>,
  'definition' | 'parts' | 'records'
> & {
  /** The screen: `queue` is the task queue whose tasks expand into sub-tasks, `tasks` is the team's task collection as a Tabela or a Kanban. */
  context: K
  /** Overrides the context's definition, typically produced with `extendCollectionView`. */
  definition?: D
  /** Overrides the context's parts map, typically produced with `defineCollectionParts`. */
  parts?: CollectionViewParts<NoInfer<D>, TOptions>
  /** The page to show, already filtered, sorted and paginated. */
  records: readonly TRecord[]
}

export type ProjectsQueueProps<
  D extends CollectionViewInput = typeof projectsQueueView,
> = ProjectsContextProps<
  'queue',
  D,
  ProjectsQueuePartsOptions,
  ProjectsQueueTask
> & {
  /** The search text; when set, the toolbar shows the search field, which reports the `search` event on every keystroke. */
  search?: string
  /** The selected tab; when set, the Todas, Ativas and Backlog tabs show under the toolbar and report the `view` event. */
  view?: ProjectsQueueView
  /** The count badge of each tab. */
  viewCounts?: ProjectsQueueViewCounts
}

export type ProjectsTasksProps<
  D extends CollectionViewInput = typeof projectsTasksView,
> = ProjectsContextProps<
  'tasks',
  D,
  ProjectsTasksPartsOptions,
  ProjectsTask
> & {
  /** The confirmed search text; when set, the toolbar shows the search field, which reports the `search` event on submit and when emptied. */
  search?: string
}

export type ProjectsProps<
  D extends CollectionViewInput | undefined = undefined,
> =
  | ProjectsQueueProps<ProjectsDefinitionOf<D, 'queue'>>
  | ProjectsTasksProps<ProjectsDefinitionOf<D, 'tasks'>>

type QueueMounted = CollectionViewProps<
  typeof projectsQueueView,
  ProjectsQueuePartsOptions
>

type TasksMounted = CollectionViewProps<
  typeof projectsTasksView,
  ProjectsTasksPartsOptions
>

function projectsOf(tasks: readonly ProjectsQueueTask[]) {
  const projects = new Set<string>()
  const visit = (list: readonly ProjectsQueueTask[]) => {
    for (const task of list) {
      projects.add(task.project)
      if (task.subtasks) visit(task.subtasks)
    }
  }
  visit(tasks)
  return [...projects].map((project) => ({ id: project, label: project }))
}

function ProjectsQueue({
  catalogs,
  context,
  definition,
  parts,
  records,
  search,
  view,
  viewCounts,
  ...rest
}: ProjectsQueueProps) {
  const base = parts ?? projectsParts.queue
  const mountedParts = useMemo(
    () => ({ ...base, options: { ...base.options, search, view, viewCounts } }),
    [base, search, view, viewCounts],
  )
  const mountedCatalogs = useMemo(
    () => ({
      ...catalogs,
      projects: catalogs?.projects ?? projectsOf(records),
    }),
    [catalogs, records],
  )
  const mounted = {
    ...rest,
    catalogs: mountedCatalogs,
    definition: definition ?? projectsViews.queue,
    parts: mountedParts,
    records,
  } as unknown as QueueMounted
  return <CollectionView key={context} {...mounted} />
}

function ProjectsTasks({
  catalogs,
  context,
  defaultState,
  definition,
  onAction,
  onStateChange,
  parts,
  records,
  search,
  state,
  ...rest
}: ProjectsTasksProps) {
  const activeDefinition = definition ?? projectsViews.tasks
  const { priorities, unassigned } = activeDefinition.texts
  const [shownState, setShownState] = useState(() => ({
    ...initialCollectionViewState(activeDefinition),
    ...defaultState,
  }))
  const { groupBy, layout } = state ?? shownState
  const rows = useMemo(() => records.map(projectsTasksRowOf), [records])
  const mountedCatalogs = useMemo(
    () => ({
      ...catalogs,
      assigneeChoices: [
        ...(catalogs?.people ?? []),
        { id: projectsNoChoice, label: unassigned },
      ],
      priorityChoices: projectsPriorityChoices.map((id) => ({
        id,
        label: priorities[id],
      })),
    }),
    [catalogs, priorities, unassigned],
  )
  const orderedRows = useMemo(() => {
    const grouping =
      groupBy === null ? undefined : activeDefinition.groupings[groupBy]
    if (layout !== 'datatable' || grouping === undefined) return rows
    const options =
      typeof grouping.options === 'string'
        ? mountedCatalogs[grouping.options].map(({ id }) => id)
        : grouping.options
    const rank = new Map<string, number>(
      options.map((id, index) => [id, index]),
    )
    const rankOf = (row: ProjectsTasksRow) =>
      rank.get(row[grouping.field]) ?? rank.size
    return [...rows].sort((a, b) => rankOf(a) - rankOf(b))
  }, [activeDefinition, groupBy, layout, mountedCatalogs, rows])
  const base = parts ?? projectsParts.tasks
  const mountedParts = useMemo(
    () => ({ ...base, options: { ...base.options, search } }),
    [base, search],
  )
  const archivedIds = useMemo(
    () => new Set(rows.filter((row) => row.archived).map((row) => row.id)),
    [rows],
  )
  const mounted = {
    ...rest,
    catalogs: mountedCatalogs,
    defaultState,
    definition: activeDefinition,
    onAction: onAction
      ? (action: Parameters<NonNullable<TasksMounted['onAction']>>[0]) => {
          if (action.type === 'move' && archivedIds.has(action.id)) return
          onAction(action)
        }
      : undefined,
    onStateChange: (
      next: typeof shownState,
      change: Parameters<NonNullable<TasksMounted['onStateChange']>>[1],
    ) => {
      setShownState(next)
      onStateChange?.(next, change)
    },
    parts: mountedParts,
    records: orderedRows,
    state,
  } as unknown as TasksMounted
  return <CollectionView key={context} {...mounted} />
}

/**
 * The one projects block, built on `CollectionView` with one definition and
 * one parts map per `context`: `projectsViews` and `projectsParts`. `queue`
 * lists tasks that expand into their sub-tasks, with the Mostrar subtarefas
 * switch, the search and the Todas, Ativas and Backlog tabs, the last two
 * reported as an `event`; `tasks` is the team's tasks as a
 * Tabela or a Kanban, with sub-tasks, groupings, edits in place, saved views,
 * selection actions and pagination. Changing `context` mounts the screen
 * anew. Controlled: it never fetches, filters, sorts, pages or edits tasks;
 * every gesture reaches `onStateChange` or `onAction`.
 */
export function Projects<
  const D extends CollectionViewInput | undefined = undefined,
>(props: ProjectsProps<D>): ReactNode {
  const loose = props as unknown as ProjectsProps
  switch (loose.context) {
    case 'queue':
      return <ProjectsQueue {...loose} />
    case 'tasks':
      return <ProjectsTasks {...loose} />
  }
}
