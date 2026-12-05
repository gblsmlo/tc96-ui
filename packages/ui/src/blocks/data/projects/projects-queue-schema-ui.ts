import { defineViewSettings } from '@tc96/ui/patterns/view-settings/components'
import {
  type DataPriority,
  dataPriorities,
} from '../shared/properties/data-priority'

export type ProjectsQueueHideableColumnId =
  | 'assignee'
  | 'priority'
  | 'project'
  | 'status'

export interface ProjectsQueueViewSettingsLabels {
  allOptions: string
  clearFilters: string
  clearSort: string
  columns: Readonly<Record<ProjectsQueueHideableColumnId, string>>
  columnsMenu: string
  display: string
  filters: string
  priorities: Readonly<Record<DataPriority, string>>
  reset: string
  settings: string
  showAllColumns: string
  showSubtasks: string
  sortBy: string
}

export interface ProjectsQueueViewSettingsOffer {
  /** Table columns the Colunas group lets the user hide, in table order; empty hides the group. */
  columns: readonly ProjectsQueueHideableColumnId[]
  labels: ProjectsQueueViewSettingsLabels
  /** Whether the Mostrar subtarefas switch is offered. */
  showSubtasksToggle: boolean
}

/**
 * The Configurações menu of `ProjectsQueue` as data. A static object cannot
 * hold the block texts the consumer overrides or the columns it hides, and the
 * Mostrar subtarefas switch cannot be hidden at runtime, so the toolbar builds
 * one of two shapes once per change of its inputs. The sort options (one pair
 * per sortable table column) and the projects come at runtime through the
 * menu `options`.
 */
export function createProjectsQueueViewSettings({
  columns,
  labels,
  showSubtasksToggle,
}: Readonly<ProjectsQueueViewSettingsOffer>) {
  const common = {
    fields: {
      fields: columns.map((id) => ({ id, label: labels.columns[id] })),
      id: 'columns',
      label: labels.columnsMenu,
      showAllLabel: labels.showAllColumns,
    },
    labels: {
      clearFilters: labels.clearFilters,
      reset: labels.reset,
      trigger: labels.settings,
    },
    version: 1,
  } as const
  const sort = {
    allLabel: labels.clearSort,
    icon: 'sort',
    id: 'sort',
    kind: 'single',
    label: labels.sortBy,
  } as const
  const filterSection = {
    id: 'filters',
    items: [
      {
        allLabel: labels.allOptions,
        countsAsFilter: true,
        icon: 'priority',
        id: 'priority',
        kind: 'single',
        label: labels.columns.priority,
        options: dataPriorities.map((value) => ({
          label: labels.priorities[value],
          value,
        })),
      },
      {
        allLabel: labels.allOptions,
        countsAsFilter: true,
        icon: 'project',
        id: 'project',
        kind: 'single',
        label: labels.columns.project,
      },
    ],
    label: labels.filters,
  } as const
  const layoutDefaults = {
    columns: columns.map((id) => id),
    priority: null,
    project: null,
    sort: null,
  }

  return showSubtasksToggle
    ? defineViewSettings({
        ...common,
        defaults: { ...layoutDefaults, subtasks: true },
        sections: [
          {
            id: 'display',
            items: [
              {
                icon: 'eye',
                id: 'subtasks',
                kind: 'toggle',
                label: labels.showSubtasks,
              },
              sort,
            ],
            label: labels.display,
          },
          filterSection,
        ],
      })
    : defineViewSettings({
        ...common,
        defaults: layoutDefaults,
        sections: [
          { id: 'display', items: [sort], label: labels.display },
          filterSection,
        ],
      })
}

/** The menu `createProjectsQueueViewSettings` builds. */
export type ProjectsQueueViewSettingsSchema = ReturnType<
  typeof createProjectsQueueViewSettings
>
