import {
  CalendarDotsIcon,
  CaretDownIcon,
  ClockCounterClockwiseIcon,
  CubeIcon,
  type Icon as PhosphorIcon,
  RowsIcon,
  SortAscendingIcon,
  StackIcon,
  TagIcon,
  TextTIcon,
  UserCircleIcon,
  UserIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import {
  priorityAppearance,
  propertyIcons,
  statusAppearance,
} from '@tc96/ui/lib/vocabulary'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/ui/menu'
import { Action } from '@tc96/ui/patterns/collection/shared/components/collection-action'
import { CollectionToolbar } from '@tc96/ui/patterns/toolbar/components/collection-toolbar'
import {
  ViewSettings,
  ViewSettingsFieldSection,
  type ViewSettingsMode,
  type ViewSettingsOption,
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/ui/patterns/view-settings/components'
import { PropertyMetaIcon } from '@tc96/ui/property-meta'
import { ToolbarButton } from '@tc96/ui/toolbar'
import type { ReactNode } from 'react'
import { dataCollectionModeIcons } from '../shared/collection/data-collection-toolbar'
import {
  tasksColumnIds,
  tasksKanbanGroupBys,
  tasksNoGroup,
  tasksPriorityFilters,
  tasksStatuses,
} from './options'
import { tasksTableToggleableColumns } from './tasks-columns'
import { tasksListToggleableColumns } from './tasks-records'
import type {
  TasksColumnId,
  TasksCreateOption,
  TasksFilterId,
  TasksGroupBy,
  TasksKanbanGroupBy,
  TasksLabels,
  TasksMode,
  TasksOption,
  TasksPerson,
  TasksPriorityFilter,
  TasksSort,
  TasksStatus,
} from './types'

export interface TasksToolbarProps {
  /** Id of the person the Responsável filter keeps; `null` when off. */
  assigneeFilter: string | null
  /**
   * The filters the Filtrar submenu offers; a filter shows only when it is
   * listed and its callback is passed.
   */
  filters: readonly TasksFilterId[]
  /** The active grouping, `null` for none. */
  groupBy: TasksGroupBy | null
  /** The groupings the Agrupamento submenu offers. */
  groupBys: readonly TasksGroupBy[]
  /** The grouping the Kanban uses: Prioridade or Status. */
  kanbanGroupBy: TasksKanbanGroupBy
  /** Id of the kind the Projeto filter keeps; `null` when off. */
  kindFilter: string | null
  /**
   * The task kinds: the options of Projeto in a row, in the filter and in the
   * action bar.
   */
  kinds: readonly TasksOption[]
  /** Resolved texts of the block, with every key present. */
  labels: TasksLabels
  /**
   * Whether the data is loading; the toolbar keeps its heading and hides the
   * controls.
   */
  loading: boolean
  /** The layout in use. */
  mode: TasksMode
  /**
   * The layouts the layout tabs offer, in the order Lista, Kanban, Tabela; with
   * fewer than two the tabs do not render.
   */
  modes: readonly TasksMode[]
  /**
   * Renders the Responsável filter; called with the chosen person id, or `null`
   * to clear it.
   */
  onAssigneeFilterChange?: (assigneeId: string | null) => void
  /**
   * The kinds of task the Nova tarefa menu offers; without them the button
   * creates at once.
   */
  createOptions: readonly TasksCreateOption[]
  /** The view switcher rendered in the toolbar left slot. */
  left: ReactNode
  /**
   * Renders the Nova tarefa button; called with the chosen kind id, or with no
   * argument when the button has no menu.
   */
  onCreate?: (optionId?: string) => void
  /** Renders Salvar preferência at the end of Exibição; called when chosen. */
  onSavePreference?: () => void
  /** Called when the Agrupamento submenu changes the grouping. */
  onGroupByChange: (groupBy: TasksGroupBy | null) => void
  /**
   * Renders the Projeto filter; called with the chosen kind id, or `null` to
   * clear it.
   */
  onKindFilterChange?: (kindId: string | null) => void
  /** Called when the layout tabs change the layout. */
  onModeChange: (mode: TasksMode) => void
  /**
   * Renders the Prioridade filter; called with the chosen priority, or `null`
   * to clear it.
   */
  onPriorityFilterChange?: (priority: TasksPriorityFilter | null) => void
  /** Called when the Ordenação submenu changes the sort. */
  onSortChange?: (sort: TasksSort) => void
  /**
   * Renders the Status filter; called with the chosen status, or `null` to
   * clear it.
   */
  onStatusFilterChange?: (status: TasksStatus | null) => void
  /**
   * Called with the new list when the Colunas submenu changes the visible
   * columns.
   */
  onVisibleColumnsChange?: (columns: TasksColumnId[]) => void
  /**
   * The people: the options of Responsáveis in a row, in the filter and in the
   * action bar.
   */
  people: readonly TasksPerson[]
  /**
   * The active Prioridade filter, `none` for tasks without one; `null` when
   * off.
   */
  priorityFilter: TasksPriorityFilter | null
  /** The active sort. */
  sort: TasksSort
  /** The sorts the Ordenação submenu offers; it needs `onSortChange`. */
  sorts: readonly TasksSort[]
  /** The active Status filter, `null` when off. */
  statusFilter: TasksStatus | null
  /**
   * The columns shown in the Tabela and in a list row; the title always stays.
   */
  visibleColumns: ReadonlySet<TasksColumnId>
}

type TasksGroupOption = TasksGroupBy | typeof tasksNoGroup

const optionIcon = 'size-4'

const modeIcons = {
  datatable: dataCollectionModeIcons.table,
  kanban: dataCollectionModeIcons.kanban,
  list: dataCollectionModeIcons.list,
} as const satisfies Record<TasksMode, ViewSettingsMode['icon']>

const sortIcons = {
  due: CalendarDotsIcon,
  kind: CubeIcon,
  priority: propertyIcons.priority,
  title: TextTIcon,
  updated: ClockCounterClockwiseIcon,
} as const satisfies Record<TasksSort, PhosphorIcon>

const columnIcons = {
  assignees: UserIcon,
  creator: UserIcon,
  due: CalendarDotsIcon,
  kind: CubeIcon,
  priority: propertyIcons.priority,
  status: propertyIcons.status,
  tags: TagIcon,
  title: TextTIcon,
  updated: ClockCounterClockwiseIcon,
} as const satisfies Record<TasksColumnId, PhosphorIcon>

const groupIcons = {
  kind: CubeIcon,
  none: RowsIcon,
  priority: propertyIcons.priority,
  status: propertyIcons.status,
} as const satisfies Record<TasksGroupOption, PhosphorIcon>

const pick = <TValue extends string>(
  values: readonly TValue[],
  value: string,
): TValue | null => values.find((item) => item === value) ?? null

const iconOption = <TValue extends string>(
  value: TValue,
  label: string,
  Icon: PhosphorIcon,
): ViewSettingsOption<TValue> => ({
  icon: <Icon aria-hidden="true" />,
  label,
  value,
})

function TasksCreateAction({
  label,
  onCreate,
  options,
}: Readonly<{
  label: string
  onCreate: (optionId?: string) => void
  options: readonly TasksCreateOption[]
}>) {
  if (options.length === 0)
    return <Action label={label} onClick={() => onCreate()} />

  return (
    <Menu>
      <MenuTrigger render={<ToolbarButton render={<Button type="button" />} />}>
        {label}
        <CaretDownIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        {options.map((option) => (
          <MenuItem key={option.id} onClick={() => onCreate(option.id)}>
            {option.icon}
            {option.label}
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}

/**
 * Toolbar of `Tasks`: the view switcher on the left and the controls (view
 * settings menu and the create button) on the right. The block builds it from
 * its own props, so it is not meant to be mounted alone.
 */
export function TasksToolbar({
  assigneeFilter,
  createOptions,
  filters,
  groupBy,
  groupBys,
  kanbanGroupBy,
  kindFilter,
  kinds,
  labels,
  left,
  loading,
  mode,
  modes,
  onAssigneeFilterChange,
  onCreate,
  onGroupByChange,
  onKindFilterChange,
  onModeChange,
  onPriorityFilterChange,
  onSavePreference,
  onSortChange,
  onStatusFilterChange,
  onVisibleColumnsChange,
  people,
  priorityFilter,
  sort,
  sorts,
  statusFilter,
  visibleColumns,
}: Readonly<TasksToolbarProps>) {
  const showStatus = filters.includes('status') && Boolean(onStatusFilterChange)
  const showPriority =
    filters.includes('priority') && Boolean(onPriorityFilterChange)
  const showAssignee =
    filters.includes('assignee') &&
    Boolean(onAssigneeFilterChange) &&
    people.length > 0
  const showKind =
    filters.includes('kind') && Boolean(onKindFilterChange) && kinds.length > 0
  const hasFilters = showStatus || showPriority || showAssignee || showKind
  const activeFilterCount =
    (showStatus && statusFilter ? 1 : 0) +
    (showPriority && priorityFilter ? 1 : 0) +
    (showAssignee && assigneeFilter ? 1 : 0) +
    (showKind && kindFilter ? 1 : 0)
  const groupValues: readonly TasksGroupOption[] =
    mode === 'kanban'
      ? tasksKanbanGroupBys.filter((item) => groupBys.includes(item))
      : [tasksNoGroup, ...groupBys]
  const showGroup = groupBys.length > 0
  const showSort = Boolean(onSortChange) && sorts.length > 0
  const viewModes = modes.map(
    (value): ViewSettingsMode<TasksMode> => ({
      icon: modeIcons[value],
      label: labels.modes[value],
      value,
    }),
  )
  const fields = (
    mode === 'datatable'
      ? tasksTableToggleableColumns
      : tasksListToggleableColumns
  ).map((id) => ({
    icon: columnIcons[id],
    id,
    label: labels.columns[id],
    visible: visibleColumns.has(id),
  }))

  return (
    <CollectionToolbar
      aria-label={labels.toolbar}
      className="min-h-14 flex-wrap gap-y-3"
      left={left}
      right={
        loading ? undefined : (
          <>
            <ViewSettings
              activeFilterCount={activeFilterCount}
              clearLabel={labels.clearFilters}
              label={labels.layout}
              mode={mode}
              modes={viewModes}
              onClearFilters={
                hasFilters
                  ? () => {
                      if (showStatus) onStatusFilterChange?.(null)
                      if (showPriority) onPriorityFilterChange?.(null)
                      if (showAssignee) onAssigneeFilterChange?.(null)
                      if (showKind) onKindFilterChange?.(null)
                    }
                  : undefined
              }
              onModeChange={onModeChange}
              onSavePreference={onSavePreference}
              savePreferenceLabel={labels.savePreference}
            >
              {showGroup || showSort ? (
                <ViewSettingsSection label={labels.layoutBy}>
                  {showGroup ? (
                    <ViewSettingsSubmenu<TasksGroupOption>
                      icon={StackIcon}
                      label={labels.groupBy}
                      onValueChange={(value) =>
                        onGroupByChange(pick(groupBys, value))
                      }
                      options={groupValues.map((item) =>
                        iconOption(
                          item,
                          labels.groupings[item],
                          groupIcons[item],
                        ),
                      )}
                      value={
                        mode === 'kanban'
                          ? kanbanGroupBy
                          : (groupBy ?? tasksNoGroup)
                      }
                    />
                  ) : null}
                  {showSort ? (
                    <ViewSettingsSubmenu<TasksSort>
                      icon={SortAscendingIcon}
                      label={labels.sortBy}
                      onValueChange={(value) => onSortChange?.(value)}
                      options={sorts.map((item) =>
                        iconOption(item, labels.sorts[item], sortIcons[item]),
                      )}
                      value={sort}
                    />
                  ) : null}
                </ViewSettingsSection>
              ) : null}
              {hasFilters ? (
                <ViewSettingsSection label={labels.filter}>
                  {showStatus ? (
                    <ViewSettingsSubmenu<TasksStatus>
                      icon={propertyIcons.status}
                      label={labels.filterBy.status}
                      all={{
                        label: labels.filterAll.status,
                        onSelect: () => onStatusFilterChange?.(null),
                      }}
                      onValueChange={(value) => onStatusFilterChange?.(value)}
                      options={tasksStatuses.map((status) => ({
                        icon: (
                          <PropertyMetaIcon
                            className={optionIcon}
                            meta={statusAppearance[status]}
                          />
                        ),
                        label: labels.statuses[status],
                        value: status,
                      }))}
                      value={statusFilter ?? undefined}
                    />
                  ) : null}
                  {showPriority ? (
                    <ViewSettingsSubmenu<TasksPriorityFilter>
                      icon={propertyIcons.priority}
                      label={labels.filterBy.priority}
                      all={{
                        label: labels.filterAll.priority,
                        onSelect: () => onPriorityFilterChange?.(null),
                      }}
                      onValueChange={(value) => onPriorityFilterChange?.(value)}
                      options={tasksPriorityFilters.map((priority) => ({
                        icon: (
                          <PropertyMetaIcon
                            className={optionIcon}
                            meta={priorityAppearance[priority]}
                          />
                        ),
                        label:
                          priority === 'none'
                            ? labels.noPriority
                            : labels.priorities[priority],
                        value: priority,
                      }))}
                      value={priorityFilter ?? undefined}
                    />
                  ) : null}
                  {showAssignee ? (
                    <ViewSettingsSubmenu
                      icon={UserIcon}
                      label={labels.filterBy.assignee}
                      all={{
                        label: labels.filterAll.assignee,
                        onSelect: () => onAssigneeFilterChange?.(null),
                      }}
                      onValueChange={(value) => onAssigneeFilterChange?.(value)}
                      options={people.map((person) =>
                        iconOption(person.id, person.label, UserCircleIcon),
                      )}
                      value={assigneeFilter ?? undefined}
                    />
                  ) : null}
                  {showKind ? (
                    <ViewSettingsSubmenu
                      icon={CubeIcon}
                      label={labels.filterBy.kind}
                      all={{
                        label: labels.filterAll.kind,
                        onSelect: () => onKindFilterChange?.(null),
                      }}
                      onValueChange={(value) => onKindFilterChange?.(value)}
                      options={kinds.map((kind) =>
                        iconOption(kind.id, kind.label, CubeIcon),
                      )}
                      value={kindFilter ?? undefined}
                    />
                  ) : null}
                </ViewSettingsSection>
              ) : null}
              {onVisibleColumnsChange ? (
                <ViewSettingsFieldSection
                  fields={fields}
                  label={labels.visibleColumns}
                  onVisibleChange={(id, visible) =>
                    onVisibleColumnsChange(
                      tasksColumnIds.filter((column) =>
                        column === id ? visible : visibleColumns.has(column),
                      ),
                    )
                  }
                />
              ) : null}
            </ViewSettings>
            {onCreate ? (
              <TasksCreateAction
                label={labels.create}
                onCreate={onCreate}
                options={createOptions}
              />
            ) : null}
          </>
        )
      }
    />
  )
}
