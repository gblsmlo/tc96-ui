import { FlagIcon, FolderIcon } from '@phosphor-icons/react'
import { MenuCheckboxItem, MenuSeparator } from '@tc96/ui/menu'
import { FilterRadioSubmenu } from '@tc96/ui/patterns/collection/shared/components/collection-filter-submenu'
import { DataGridColumnsSubmenu } from '@tc96/ui/patterns/data-grid/components/data-grid-columns-submenu'
import { DataGridSearch } from '@tc96/ui/patterns/data-grid/components/data-grid-search'
import { DataGridSortSubmenu } from '@tc96/ui/patterns/data-grid/components/data-grid-sort-submenu'
import type { UseDataGridReturn } from '@tc96/ui/patterns/data-grid/hooks/use-data-grid'
import {
  CollectionToolbarDescription,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/ui/patterns/toolbar/components/collection-toolbar-heading'
import {
  ViewSettings,
  ViewSettingsSection,
} from '@tc96/ui/patterns/view-settings/components'
import { GridToolbar, GridToolbarButton } from '../../shared/grid/grid-toolbar'
import { dataPriorities } from '../../shared/properties/data-priority'
import type { Projects1Labels, Projects1Task } from './types'

export interface Projects1ToolbarProps {
  /** Description shown under the title in the toolbar heading. */
  description: string
  /** Resolved texts of the block, with every key present. */
  labels: Projects1Labels
  /** Renders the primary create button; called when it is pressed. */
  onCreate?: () => void
  /** Called when the Mostrar subtarefas switch changes. */
  onShowSubtasksChange?: (showSubtasks: boolean) => void
  /** The projects the Projeto filter offers. */
  projects: readonly string[]
  /** Whether sub-tasks show under their task. */
  showSubtasks: boolean
  /**
   * The table instance whose sort, columns, density and filters the toolbar
   * menus read and change.
   */
  table: UseDataGridReturn<Projects1Task>['table']
}

/**
 * Toolbar of `Projects1`: the heading on the left and the controls (search,
 * view settings menu and the action buttons) on the right. The block builds it
 * from its own props, so it is not meant to be mounted alone.
 */
export function Projects1Toolbar({
  description,
  labels,
  onCreate,
  onShowSubtasksChange,
  projects,
  showSubtasks,
  table,
}: Readonly<Projects1ToolbarProps>) {
  const filters = table.store.state.columnFilters
  const filterValue = (id: string) =>
    (filters.find((filter) => filter.id === id)?.value as string | undefined) ??
    ''
  const setFilter = (id: string, value: string) => {
    table.getColumn(id)?.setFilterValue(value || undefined)
    table.setPageIndex(0)
  }

  return (
    <GridToolbar
      aria-label={labels.toolbar}
      left={
        <CollectionToolbarHeading>
          <CollectionToolbarTitle>{labels.title}</CollectionToolbarTitle>
          <CollectionToolbarDescription>
            {description}
          </CollectionToolbarDescription>
        </CollectionToolbarHeading>
      }
      right={
        <>
          <DataGridSearch
            aria-label={labels.search}
            className="w-40 sm:w-64 sm:max-w-none"
            placeholder={labels.search}
            table={table}
          />
          <ViewSettings
            activeFilterCount={filters.length}
            clearLabel={labels.clearFilters}
            formatTriggerLabel={labels.filtersTrigger}
            label={labels.settings}
            onClearFilters={() => {
              table.resetColumnFilters()
              table.setPageIndex(0)
            }}
          >
            <ViewSettingsSection label={labels.display}>
              {onShowSubtasksChange ? (
                <MenuCheckboxItem
                  checked={showSubtasks}
                  closeOnClick={false}
                  onCheckedChange={(checked) =>
                    onShowSubtasksChange(Boolean(checked))
                  }
                  variant="switch"
                >
                  {labels.showSubtasks}
                </MenuCheckboxItem>
              ) : null}
              <DataGridSortSubmenu
                clearLabel={labels.clearSort}
                getOptionLabel={labels.sortOption}
                label={labels.sortBy}
                table={table}
              />
              <DataGridColumnsSubmenu
                label={labels.columnsMenu}
                table={table}
              />
            </ViewSettingsSection>
            <MenuSeparator />
            <ViewSettingsSection label={labels.filters}>
              <FilterRadioSubmenu
                clearLabel={labels.allOptions}
                icon={FlagIcon}
                label={labels.columns.priority}
                onValueChange={(value) => setFilter('priority', value)}
                options={dataPriorities.map((priority) => [
                  priority,
                  labels.priorities[priority],
                ])}
                value={filterValue('priority')}
              />
              <FilterRadioSubmenu
                clearLabel={labels.allOptions}
                icon={FolderIcon}
                label={labels.columns.project}
                onValueChange={(value) => setFilter('project', value)}
                options={projects.map((project) => [project, project])}
                value={filterValue('project')}
              />
            </ViewSettingsSection>
          </ViewSettings>
          {onCreate ? (
            <GridToolbarButton onClick={onCreate} variant="default">
              {labels.create}
            </GridToolbarButton>
          ) : null}
        </>
      }
    />
  )
}
