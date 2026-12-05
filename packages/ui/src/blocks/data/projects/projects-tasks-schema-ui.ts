import { defineViewSettings } from '@tc96/ui/patterns/view-settings/components'
import type {
  ProjectsTasksFilterId,
  ProjectsTasksGroupBy,
  ProjectsTasksKanbanGroupBy,
  ProjectsTasksMode,
} from './projects-tasks-ids'

export interface ProjectsTasksViewSettingsLabels {
  allAssignees: string
  allStatuses: string
  archivedFilter: string
  archivedOptions: Readonly<Record<'exclude', string>>
  clearFilters: string
  columns: Readonly<Record<'assignee' | 'status' | 'tags', string>>
  display: string
  filters: string
  groupBy: string
  grouping: string
  groupings: Readonly<Record<ProjectsTasksGroupBy | 'none', string>>
  modes: Readonly<Record<ProjectsTasksMode, string>>
  reset: string
  savePreference: string
  sort: string
  sortBy: string
}

export interface ProjectsTasksViewSettingsOffer {
  /** Filters on offer; only these count in the trigger and in "Limpar filtros". */
  filters: readonly ProjectsTasksFilterId[]
  /** Groupings on offer, besides "none". */
  groupBys: readonly ProjectsTasksGroupBy[]
  /** The groupings the Kanban may use, in menu order. */
  kanbanGroupBys: readonly ProjectsTasksKanbanGroupBy[]
  labels: ProjectsTasksViewSettingsLabels
  /** Layouts the tabs offer. */
  modes: readonly ProjectsTasksMode[]
}

const noGroup = 'none' as const

const hidden = { hidden: true } as const

const modeIcons = {
  kanban: 'kanban',
  table: 'table',
} as const satisfies Record<ProjectsTasksMode, string>

const groupingIcons = {
  assignee: 'user',
  none: 'list',
  priority: 'priority',
  status: 'status',
} as const satisfies Record<ProjectsTasksGroupBy | typeof noGroup, string>

/**
 * The Exibição menu of `ProjectsTasks` as data. A static object cannot hold
 * the block texts the consumer overrides or the groupings it offers, so the
 * toolbar builds this once per change of its inputs. Sort, status, assignee,
 * archived and tags options come at runtime through the menu `options`.
 */
export function createProjectsTasksViewSettings({
  filters,
  groupBys,
  kanbanGroupBys,
  labels,
  modes,
}: Readonly<ProjectsTasksViewSettingsOffer>) {
  const schemaModes: readonly ProjectsTasksMode[] =
    modes.length > 0 ? modes : ['table']
  const groupValues: readonly (ProjectsTasksGroupBy | typeof noGroup)[] = [
    noGroup,
    ...groupBys,
  ]
  const kanbanGroupOptions = kanbanGroupBys.filter((value) =>
    groupBys.includes(value),
  )
  const kanbanGroupDefault = kanbanGroupOptions[0] ?? noGroup
  const layoutDefaults = (mode: ProjectsTasksMode) => ({
    archived: null,
    assignee: null,
    groupBy: mode === 'kanban' ? kanbanGroupDefault : noGroup,
    sort: 'newest',
    status: null,
    tags: [],
  })

  return defineViewSettings({
    defaults: {
      layouts: {
        kanban: layoutDefaults('kanban'),
        table: layoutDefaults('table'),
      },
      mode: schemaModes[0] ?? 'table',
    },
    labels: {
      clearFilters: labels.clearFilters,
      reset: labels.reset,
      savePreference: labels.savePreference,
      trigger: labels.display,
    },
    layouts: [
      {
        items: {
          groupBy:
            kanbanGroupOptions.length === 0
              ? hidden
              : { options: kanbanGroupOptions },
        },
        layout: 'kanban',
      },
    ],
    modes: schemaModes.map((value) => ({
      icon: modeIcons[value],
      label: labels.modes[value],
      value,
    })),
    sections: [
      {
        id: 'sort',
        items: [
          {
            icon: 'sort',
            id: 'sort',
            kind: 'single',
            label: labels.sortBy,
          },
        ],
        label: labels.sort,
      },
      {
        id: 'grouping',
        items: [
          {
            icon: 'group',
            id: 'groupBy',
            kind: 'single',
            label: labels.groupBy,
            options: groupValues.map((value) => ({
              icon: groupingIcons[value],
              label: labels.groupings[value],
              value,
            })),
          },
        ],
        label: labels.grouping,
      },
      {
        id: 'filters',
        items: [
          {
            allLabel: labels.allStatuses,
            countsAsFilter: filters.includes('status'),
            icon: 'status',
            id: 'status',
            kind: 'single',
            label: labels.columns.status,
          },
          {
            allLabel: labels.allAssignees,
            countsAsFilter: filters.includes('assignee'),
            icon: 'user',
            id: 'assignee',
            kind: 'single',
            label: labels.columns.assignee,
          },
          {
            allLabel: labels.archivedOptions.exclude,
            countsAsFilter: filters.includes('archived'),
            icon: 'archive',
            id: 'archived',
            kind: 'single',
            label: labels.archivedFilter,
          },
          {
            countsAsFilter: filters.includes('tags'),
            icon: 'tag',
            id: 'tags',
            kind: 'multi',
            label: labels.columns.tags,
          },
        ],
        label: labels.filters,
      },
    ],
    version: 1,
  })
}

/** The menu `createProjectsTasksViewSettings` builds. */
export type ProjectsTasksViewSettingsSchema = ReturnType<
  typeof createProjectsTasksViewSettings
>
