import { DataGridDensitySubmenu } from '@tc96/ui/patterns/data-grid/components/data-grid-density-submenu'
import { DataGridSortSubmenu } from '@tc96/ui/patterns/data-grid/components/data-grid-sort-submenu'
import { isConditionComplete } from '@tc96/ui/patterns/data-grid/lib/data-grid-conditions'
import { DataTableColumnsSubmenu } from '@tc96/ui/patterns/data-table/data-table-columns-submenu'
import type { DataTableTable } from '@tc96/ui/patterns/data-table/data-table-features'
import {
  ViewSettings,
  ViewSettingsSection,
} from '@tc96/ui/patterns/view-settings/components'
import type { ReactNode } from 'react'
import { TableToolbar, TableToolbarButton } from '../shared/table/table-toolbar'
import type {
  RevenueRenewal,
  RevenueRenewalsCondition,
  RevenueRenewalsLabels,
} from './types'

export interface RevenueRenewalsToolbarProps {
  /** The active conditions of the filter builder. */
  conditions: readonly RevenueRenewalsCondition[]
  /** Resolved texts of the block, with every key present. */
  labels: RevenueRenewalsLabels
  /** Content of the toolbar left slot: the heading of the block. */
  left: ReactNode
  /**
   * Called with the whole new list when a condition is added, edited or
   * removed.
   */
  onConditionsChange?: (conditions: RevenueRenewalsCondition[]) => void
  /** Renders the primary create button; called when it is pressed. */
  onCreate?: () => void
  /** Renders Salvar visualização; called when it is chosen. */
  onSaveView?: () => void
  /**
   * The table instance whose sort, columns, density and filters the toolbar
   * menus read and change.
   */
  table: DataTableTable<RevenueRenewal>
}

/**
 * Toolbar of `RevenueRenewals`: the heading on the left and the controls (search, view
 * settings menu and the action buttons) on the right. The block builds it from
 * its own props, so it is not meant to be mounted alone.
 */
export function RevenueRenewalsToolbar({
  conditions,
  labels,
  left,
  onConditionsChange,
  onCreate,
  onSaveView,
  table,
}: Readonly<RevenueRenewalsToolbarProps>) {
  const activeFilterCount = conditions.filter(isConditionComplete).length

  return (
    <TableToolbar
      aria-label={labels.toolbar}
      left={left}
      right={
        <>
          <ViewSettings
            activeFilterCount={activeFilterCount}
            clearLabel={labels.conditions.clearFilters}
            formatTriggerLabel={labels.filterCount}
            label={labels.settings}
            onClearFilters={() => onConditionsChange?.([])}
            onSavePreference={onSaveView}
            savePreferenceLabel={labels.saveView}
          >
            <ViewSettingsSection label={labels.settings}>
              <DataGridSortSubmenu
                clearLabel={labels.clearSort}
                getOptionLabel={labels.sortOption}
                label={labels.sortBy}
                table={table}
              />
              <DataGridDensitySubmenu
                densityLabels={labels.densities}
                label={labels.density}
                table={table}
              />
              <DataTableColumnsSubmenu
                label={labels.columnsMenu}
                table={table}
              />
            </ViewSettingsSection>
          </ViewSettings>
          {onCreate ? (
            <TableToolbarButton onClick={onCreate} variant="default">
              {labels.create}
            </TableToolbarButton>
          ) : null}
        </>
      }
    />
  )
}
