import { CollectionSearchField } from '@tc96/ui/patterns/collection/shared/components/collection-search-field'
import { CollectionToolbar } from '@tc96/ui/patterns/toolbar/components/collection-toolbar'
import {
  CollectionToolbarDescription,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/ui/patterns/toolbar/components/collection-toolbar-heading'
import {
  ViewSettingsMenu,
  type ViewSettingsValue,
} from '@tc96/ui/patterns/view-settings/components'
import { type ReactNode, useMemo } from 'react'
import {
  DataCollectionToolbarButton,
  dataCollectionModeIcons,
} from '../shared/collection/data-collection-toolbar'
import {
  projectsTasksArchivedChoices,
  projectsTasksGroupBys,
  projectsTasksKanbanGroupBys,
  projectsTasksModes,
  projectsTasksNoGroup,
  projectsTasksSorts,
  projectsTasksStatuses,
} from './projects-tasks-options'
import {
  createProjectsTasksViewSettings,
  type ProjectsTasksViewSettingsSchema,
} from './projects-tasks-schema-ui'
import type {
  ProjectsTasksArchived,
  ProjectsTasksGroupBy,
  ProjectsTasksKanbanGroupBy,
  ProjectsTasksLabels,
  ProjectsTasksMode,
  ProjectsTasksOption,
  ProjectsTasksPerson,
  ProjectsTasksSort,
  ProjectsTasksStatus,
} from './types'

export interface ProjectsTasksToolbarProps {
  /** The Arquivadas filter; `null` and `exclude` hide archived tasks. */
  archivedFilter: ProjectsTasksArchived | null
  /** Id of the person the Responsável filter keeps; `null` when off. */
  assigneeFilter: string | null
  /**
   * The options of Responsável in a row, in the filter, in the action bar and
   * in the grouping.
   */
  assignees: readonly ProjectsTasksPerson[]
  /**
   * Shows skeleton rows in the Responsável filter submenu while the options
   * load.
   */
  assigneesLoading: boolean
  /** The active grouping, `null` for none. */
  groupBy: ProjectsTasksGroupBy | null
  /** The grouping the Kanban uses: Prioridade or Status. */
  kanbanGroupBy: ProjectsTasksKanbanGroupBy
  /** Resolved texts of the block, with every key present. */
  labels: ProjectsTasksLabels
  /** Content of the toolbar left slot: the heading of the block. */
  left?: ReactNode
  /**
   * Whether the data is loading; the toolbar keeps its heading and hides the
   * controls.
   */
  loading: boolean
  /** The layout in use. */
  mode: ProjectsTasksMode
  /**
   * Called with the chosen Arquivadas option, or `null` to hide archived tasks.
   */
  onArchivedFilterChange?: (archived: ProjectsTasksArchived | null) => void
  /**
   * Renders the Responsável filter; called with the chosen person id, or `null`
   * to clear it.
   */
  onAssigneeFilterChange?: (assigneeId: string | null) => void
  /** Renders the primary create button; called when it is pressed. */
  onCreate?: () => void
  /** Called when the Agrupamento submenu changes the grouping. */
  onGroupByChange: (groupBy: ProjectsTasksGroupBy | null) => void
  /** Called when the layout tabs change the layout. */
  onModeChange: (mode: ProjectsTasksMode) => void
  /** Renders Salvar preferência at the end of Exibição; called when chosen. */
  onSavePreference?: () => void
  /**
   * Renders the search field; called on submit and when the field is emptied.
   */
  onSearchChange?: (search: string) => void
  /** Called when the Ordenação submenu changes the sort. */
  onSortChange?: (sort: ProjectsTasksSort) => void
  /**
   * Renders the Status filter; called with the chosen status, or `null` to
   * clear it.
   */
  onStatusFilterChange?: (status: ProjectsTasksStatus | null) => void
  /** Called with the ids the Tags filter keeps. */
  onTagFilterChange?: (tagIds: string[]) => void
  /** The text of the search field. */
  search: string
  /** The active sort. */
  sort: ProjectsTasksSort
  /** The active Status filter, `null` when off. */
  statusFilter: ProjectsTasksStatus | null
  /** Ids of the tags the Tags filter keeps. */
  tagFilter: readonly string[]
  /** The tag catalog: the tags of a row and the Tags filter. */
  tags: readonly ProjectsTasksOption[]
  /** Shows skeleton rows in the Tags filter submenu while the options load. */
  tagsLoading: boolean
  /** The Exibição menu as data; built from `labels` when absent. */
  viewSettingsSchema?: ProjectsTasksViewSettingsSchema
}

const pick = <TValue extends string>(
  values: readonly TValue[],
  value: string | null,
): TValue | null =>
  value === null ? null : (values.find((item) => item === value) ?? null)

const sameIds = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && a.every((id) => b.includes(id))

/**
 * Toolbar of `ProjectsTasks`: the heading on the left and the controls (search,
 * view settings menu and the action buttons) on the right. The block builds it
 * from its own props, so it is not meant to be mounted alone.
 */
export function ProjectsTasksToolbar({
  archivedFilter,
  assigneeFilter,
  assignees,
  assigneesLoading,
  groupBy,
  kanbanGroupBy,
  labels,
  left,
  loading,
  mode,
  onArchivedFilterChange,
  onAssigneeFilterChange,
  onCreate,
  onGroupByChange,
  onModeChange,
  onSavePreference,
  onSearchChange,
  onSortChange,
  onStatusFilterChange,
  onTagFilterChange,
  search,
  sort,
  statusFilter,
  tagFilter,
  tags,
  tagsLoading,
  viewSettingsSchema,
}: Readonly<ProjectsTasksToolbarProps>) {
  const showStatus = Boolean(onStatusFilterChange)
  const showAssignee =
    Boolean(onAssigneeFilterChange) &&
    (assignees.length > 0 || assigneesLoading)
  const showArchived = Boolean(onArchivedFilterChange)
  const showTags =
    Boolean(onTagFilterChange) && (tags.length > 0 || tagsLoading)
  const schema = useMemo(
    () =>
      viewSettingsSchema ??
      createProjectsTasksViewSettings({
        filters: [
          ...(showStatus ? (['status'] as const) : []),
          ...(showAssignee ? (['assignee'] as const) : []),
          ...(showArchived ? (['archived'] as const) : []),
          ...(showTags ? (['tags'] as const) : []),
        ],
        groupBys: projectsTasksGroupBys,
        kanbanGroupBys: projectsTasksKanbanGroupBys,
        labels,
        modes: projectsTasksModes,
      }),
    [
      labels,
      showArchived,
      showAssignee,
      showStatus,
      showTags,
      viewSettingsSchema,
    ],
  )
  const layoutValue = (
    layout: ProjectsTasksMode,
  ): ViewSettingsValue<typeof schema>['layouts'][ProjectsTasksMode] => ({
    archived:
      archivedFilter && archivedFilter !== 'exclude' ? archivedFilter : null,
    assignee: assigneeFilter,
    groupBy:
      layout === 'kanban' ? kanbanGroupBy : (groupBy ?? projectsTasksNoGroup),
    sort,
    status: statusFilter,
    tags: tagFilter,
  })
  const value: ViewSettingsValue<typeof schema> = {
    layouts: { kanban: layoutValue('kanban'), table: layoutValue('table') },
    mode,
  }

  return (
    <CollectionToolbar
      aria-label={labels.toolbar}
      className="min-h-14 flex-wrap gap-y-3"
      left={
        left ?? (
          <CollectionToolbarHeading>
            <CollectionToolbarTitle>{labels.title}</CollectionToolbarTitle>
            <CollectionToolbarDescription />
          </CollectionToolbarHeading>
        )
      }
      right={
        <>
          {loading || !onSearchChange ? null : (
            <CollectionSearchField
              label={labels.search}
              onCommit={onSearchChange}
              placeholder={labels.search}
              value={search}
            />
          )}
          <ViewSettingsMenu
            formatTriggerLabel={labels.filterCount}
            icons={dataCollectionModeIcons}
            loading={{
              assignee: showAssignee && assigneesLoading,
              tags: showTags && tagsLoading,
            }}
            onSavePreference={
              onSavePreference ? () => onSavePreference() : undefined
            }
            onValueChange={(next, details) => {
              if (details.reason === 'mode') {
                onModeChange(next.mode)
                return
              }
              const before = layoutValue(mode)
              const after = next.layouts[next.mode]
              if (after.status !== before.status) {
                onStatusFilterChange?.(
                  pick(projectsTasksStatuses, after.status),
                )
              }
              if (after.assignee !== before.assignee) {
                onAssigneeFilterChange?.(after.assignee)
              }
              if (after.archived !== before.archived) {
                onArchivedFilterChange?.(
                  pick(projectsTasksArchivedChoices, after.archived),
                )
              }
              if (!sameIds(after.tags, before.tags)) {
                onTagFilterChange?.([...after.tags])
              }
              if (after.groupBy !== before.groupBy) {
                onGroupByChange(pick(projectsTasksGroupBys, after.groupBy))
              }
              const nextSort = pick(projectsTasksSorts, after.sort)
              if (after.sort !== before.sort && nextSort) {
                onSortChange?.(nextSort)
              }
            }}
            options={{
              archived: showArchived
                ? projectsTasksArchivedChoices.map((item) => ({
                    label: labels.archivedOptions[item],
                    value: item,
                  }))
                : undefined,
              assignee: showAssignee
                ? assignees.map((assignee) => ({
                    label: assignee.label,
                    value: assignee.id,
                  }))
                : undefined,
              sort: onSortChange
                ? projectsTasksSorts.map((item) => ({
                    label: labels.sorts[item],
                    value: item,
                  }))
                : undefined,
              status: showStatus
                ? projectsTasksStatuses.map((item) => ({
                    label: labels.statuses[item],
                    value: item,
                  }))
                : undefined,
              tags: showTags
                ? tags.map((tag) => ({ label: tag.label, value: tag.id }))
                : undefined,
            }}
            schema={schema}
            value={value}
          />
          {loading || !onCreate ? null : (
            <DataCollectionToolbarButton onClick={onCreate} variant="default">
              {labels.create}
            </DataCollectionToolbarButton>
          )}
        </>
      }
    />
  )
}
