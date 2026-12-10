'use client'

import { IdentificationBadgeIcon, UsersThreeIcon } from '@phosphor-icons/react'
import { MenuCheckboxItem, MenuSeparator } from '@tc96/ui/menu'
import { FilterRadioSubmenu } from '@tc96/ui/patterns/collection/shared/components/collection-filter-submenu'
import { DataGridDensitySubmenu } from '@tc96/ui/patterns/data-grid/components/data-grid-density-submenu'
import { DataGridSortSubmenu } from '@tc96/ui/patterns/data-grid/components/data-grid-sort-submenu'
import { DataTableColumnsSubmenu } from '@tc96/ui/patterns/data-table/data-table-columns-submenu'
import type { DataTableTable } from '@tc96/ui/patterns/data-table/data-table-features'
import type { DataTableTableMeta } from '@tc96/ui/patterns/data-table/data-table-types'
import {
  CollectionToolbarDescription,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/ui/patterns/toolbar/components/collection-toolbar-heading'
import {
  ViewSettings,
  ViewSettingsSection,
} from '@tc96/ui/patterns/view-settings/components'
import { sortFromSorting } from '../shared/table/table-state'
import { TableToolbar } from '../shared/table/table-toolbar'
import type {
  TeamColumnVisibility,
  TeamLabels,
  TeamMember,
  TeamSettings,
  TeamToggleColumnId,
} from './types'

const teamToggleColumns: readonly TeamToggleColumnId[] = [
  'role',
  'team',
  'rating',
  'lastSeen',
  'activity',
  'priority',
  'location',
  'joined',
]

type TeamTable = DataTableTable<TeamMember>

export interface TeamToolbarProps {
  /** Description shown under the title in the toolbar heading. */
  description: string
  /** Resolved texts of the block, with every key present. */
  labels: TeamLabels
  /** Called with the settings the user chose when the saved view is saved. */
  onSave?: (settings: TeamSettings) => void
  /** Called when the Mostrar pausados switch changes. */
  onShowPausedChange?: (showPaused: boolean) => void
  /** Whether paused members are listed. */
  showPaused: boolean
  /**
   * The table instance whose sort, columns, density and filters the toolbar
   * menus read and change.
   */
  table: TeamTable
}

const uniqueOptions = (values: readonly string[]) =>
  [...new Set(values)].map((value) => [value, value] as const)

function ColumnFilter({
  icon,
  id,
  labels,
  options,
  table,
}: Readonly<{
  icon: typeof UsersThreeIcon
  id: 'role' | 'team'
  labels: TeamLabels
  options: readonly (readonly [string, string])[]
  table: TeamTable
}>) {
  const column = table.getColumn(id)

  return (
    <FilterRadioSubmenu
      clearLabel={labels.filterAll}
      icon={icon}
      label={labels.columns[id]}
      onValueChange={(value) => {
        column?.setFilterValue(value || undefined)
        table.setPageIndex(0)
      }}
      options={options}
      value={String(column?.getFilterValue() ?? '')}
    />
  )
}

/**
 * Toolbar of `Team`: the heading on the left and the controls (search, view
 * settings menu and the action buttons) on the right. The block builds it from
 * its own props, so it is not meant to be mounted alone.
 */
export function TeamToolbar({
  description,
  labels,
  onSave,
  onShowPausedChange,
  showPaused,
  table,
}: Readonly<TeamToolbarProps>) {
  const members = table.options.data
  const activeFilterCount = table.store.state.columnFilters.length

  const currentVisibility = (): TeamColumnVisibility =>
    Object.fromEntries(
      teamToggleColumns.map((id) => [
        id,
        table.getColumn(id)?.getIsVisible() ?? true,
      ]),
    )

  return (
    <TableToolbar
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
        <ViewSettings
          activeFilterCount={activeFilterCount}
          clearLabel={labels.clearFilters}
          formatTriggerLabel={labels.settingsWithFilters}
          label={labels.settings}
          onClearFilters={() => table.resetColumnFilters()}
          onSavePreference={
            onSave
              ? () =>
                  onSave({
                    columnVisibility: currentVisibility(),
                    density:
                      (table.options.meta as DataTableTableMeta | undefined)
                        ?.dataGridDensity ?? 'medium',
                    showPaused,
                    sort: sortFromSorting(table.store.state.sorting),
                  })
              : undefined
          }
          savePreferenceLabel={labels.save}
        >
          <ViewSettingsSection label={labels.display}>
            <DataGridSortSubmenu
              clearLabel={labels.clearSort}
              getOptionLabel={labels.sortOption}
              label={labels.sorting}
              table={table}
            />
            <DataTableColumnsSubmenu
              label={labels.displayedProperties}
              table={table}
            />
            <DataGridDensitySubmenu
              densityLabels={labels.densities}
              label={labels.density}
              table={table}
            />
            {onShowPausedChange ? (
              <MenuCheckboxItem
                checked={showPaused}
                closeOnClick={false}
                onCheckedChange={(checked) =>
                  onShowPausedChange(Boolean(checked))
                }
              >
                {labels.pausedMembers}
              </MenuCheckboxItem>
            ) : null}
          </ViewSettingsSection>
          <MenuSeparator />
          <ViewSettingsSection label={labels.filters}>
            <ColumnFilter
              icon={IdentificationBadgeIcon}
              id="role"
              labels={labels}
              options={uniqueOptions(
                members.map((member) => member.role.label),
              )}
              table={table}
            />
            <ColumnFilter
              icon={UsersThreeIcon}
              id="team"
              labels={labels}
              options={uniqueOptions(members.map((member) => member.team.name))}
              table={table}
            />
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  )
}
