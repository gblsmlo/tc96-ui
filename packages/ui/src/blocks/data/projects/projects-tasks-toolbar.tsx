import {
  ArchiveIcon,
  ArrowsDownUpIcon,
  ShapesIcon,
  TagIcon,
  UserIcon,
} from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import { MenuSeparator } from '@tc96/ui/menu'
import {
  FilterCheckboxSubmenu,
  FilterRadioSubmenu,
} from '@tc96/ui/patterns/collection/shared/components/collection-filter-submenu'
import { CollectionSearchField } from '@tc96/ui/patterns/collection/shared/components/collection-search-field'
import { SortRadioSubmenu } from '@tc96/ui/patterns/collection/shared/components/collection-sort-submenu'
import { ViewSettingsSection } from '@tc96/ui/patterns/view-settings/components'
import type { ReactNode } from 'react'
import { DataCollectionSettingsToolbar } from '../shared/collection/data-collection-settings-toolbar'
import { DataCollectionToolbarButton } from '../shared/collection/data-collection-toolbar'
import {
  projectsTasksArchivedChoices,
  projectsTasksGroupBys,
  projectsTasksKanbanGroupBys,
  projectsTasksModes,
  projectsTasksNoGroup,
  projectsTasksSorts,
  projectsTasksStatuses,
} from './projects-tasks-options'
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
}

const pick = <TValue extends string>(
  values: readonly TValue[],
  value: string,
): TValue | null => values.find((item) => item === value) ?? null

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
}: Readonly<ProjectsTasksToolbarProps>) {
  const showStatus = Boolean(onStatusFilterChange)
  const showAssignee =
    Boolean(onAssigneeFilterChange) &&
    (assignees.length > 0 || assigneesLoading)
  const showArchived = Boolean(onArchivedFilterChange)
  const showTags =
    Boolean(onTagFilterChange) && (tags.length > 0 || tagsLoading)
  const archivedValue =
    archivedFilter && archivedFilter !== 'exclude' ? archivedFilter : ''
  const hasFilters = showStatus || showAssignee || showArchived || showTags
  const activeFilterCount =
    (showStatus && statusFilter ? 1 : 0) +
    (showAssignee && assigneeFilter ? 1 : 0) +
    (showArchived && archivedValue ? 1 : 0) +
    (showTags && tagFilter.length > 0 ? 1 : 0)
  const groupOptions =
    mode === 'kanban'
      ? projectsTasksKanbanGroupBys.map(
          (item) => [item, labels.groupings[item]] as const,
        )
      : [
          [projectsTasksNoGroup, labels.groupings.none] as const,
          ...projectsTasksGroupBys.map(
            (item) => [item, labels.groupings[item]] as const,
          ),
        ]

  return (
    <DataCollectionSettingsToolbar<ProjectsTasksMode>
      actions={
        onCreate ? (
          <DataCollectionToolbarButton onClick={onCreate} variant="default">
            {labels.create}
          </DataCollectionToolbarButton>
        ) : null
      }
      activeFilterCount={activeFilterCount}
      labels={labels}
      left={left}
      loading={loading}
      mode={mode}
      modeLabels={labels.modes}
      modes={projectsTasksModes}
      onClearFilters={() => {
        if (showStatus) onStatusFilterChange?.(null)
        if (showAssignee) onAssigneeFilterChange?.(null)
        if (showArchived) onArchivedFilterChange?.(null)
        if (showTags) onTagFilterChange?.([])
      }}
      onModeChange={onModeChange}
      onSavePreference={onSavePreference}
      savePreferenceLabel={labels.savePreference}
      search={
        onSearchChange ? (
          <CollectionSearchField
            label={labels.search}
            onCommit={onSearchChange}
            placeholder={labels.search}
            value={search}
          />
        ) : null
      }
    >
      {onSortChange ? (
        <>
          <ViewSettingsSection label={labels.sort}>
            <SortRadioSubmenu<ProjectsTasksSort>
              icon={ArrowsDownUpIcon}
              label={labels.sortBy}
              onValueChange={onSortChange}
              options={projectsTasksSorts.map(
                (item) => [item, labels.sorts[item]] as const,
              )}
              value={sort}
            />
          </ViewSettingsSection>
          <MenuSeparator />
        </>
      ) : null}
      <ViewSettingsSection label={labels.grouping}>
        <SortRadioSubmenu<string>
          icon={ShapesIcon}
          label={labels.groupBy}
          onValueChange={(value) =>
            onGroupByChange(pick(projectsTasksGroupBys, value))
          }
          options={groupOptions}
          value={
            mode === 'kanban'
              ? kanbanGroupBy
              : (groupBy ?? projectsTasksNoGroup)
          }
        />
      </ViewSettingsSection>
      {hasFilters ? (
        <>
          <MenuSeparator />
          <ViewSettingsSection label={labels.filters}>
            {showStatus ? (
              <FilterRadioSubmenu
                clearLabel={labels.allStatuses}
                icon={propertyIcons.status}
                label={labels.columns.status}
                onValueChange={(value) =>
                  onStatusFilterChange?.(pick(projectsTasksStatuses, value))
                }
                options={projectsTasksStatuses.map(
                  (item) => [item, labels.statuses[item]] as const,
                )}
                value={statusFilter ?? ''}
              />
            ) : null}
            {showAssignee ? (
              <FilterRadioSubmenu
                clearLabel={labels.allAssignees}
                icon={UserIcon}
                label={labels.columns.assignee}
                loading={assigneesLoading}
                onValueChange={(value) =>
                  onAssigneeFilterChange?.(value || null)
                }
                options={assignees.map(
                  (assignee) => [assignee.id, assignee.label] as const,
                )}
                value={assigneeFilter ?? ''}
              />
            ) : null}
            {showArchived ? (
              <FilterRadioSubmenu
                clearLabel={labels.archivedOptions.exclude}
                icon={ArchiveIcon}
                label={labels.archivedFilter}
                onValueChange={(value) =>
                  onArchivedFilterChange?.(
                    pick(projectsTasksArchivedChoices, value),
                  )
                }
                options={projectsTasksArchivedChoices.map(
                  (item) => [item, labels.archivedOptions[item]] as const,
                )}
                value={archivedValue}
              />
            ) : null}
            {showTags ? (
              <FilterCheckboxSubmenu
                icon={TagIcon}
                label={labels.columns.tags}
                loading={tagsLoading}
                onValueChange={(tagIds) => onTagFilterChange?.(tagIds)}
                options={tags.map((tag) => [tag.id, tag.label] as const)}
                value={tagFilter}
              />
            ) : null}
          </ViewSettingsSection>
        </>
      ) : null}
    </DataCollectionSettingsToolbar>
  )
}
