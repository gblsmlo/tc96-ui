import { DataGridColumnsSubmenu } from '@tc96/ui/patterns/data-grid/components/data-grid-columns-submenu'
import { DataGridDensitySubmenu } from '@tc96/ui/patterns/data-grid/components/data-grid-density-submenu'
import { DataGridSortSubmenu } from '@tc96/ui/patterns/data-grid/components/data-grid-sort-submenu'
import type { UseDataGridReturn } from '@tc96/ui/patterns/data-grid/hooks/use-data-grid'
import { isConditionComplete } from '@tc96/ui/patterns/data-grid/lib/data-grid-conditions'
import {
  ViewSettings,
  ViewSettingsSection,
} from '@tc96/ui/patterns/view-settings/components'
import type { ReactNode } from 'react'
import { GridToolbar, GridToolbarButton } from '../../shared/grid/grid-toolbar'
import type {
  Revenue1Condition,
  Revenue1Labels,
  Revenue1Renewal,
} from './types'

export interface Revenue1ToolbarProps {
  /** The active conditions of the filter builder. */
  conditions: readonly Revenue1Condition[]
  /** Resolved texts of the block, with every key present. */
  labels: Revenue1Labels
  /** Content of the toolbar left slot: the heading of the block. */
  left: ReactNode
  /**
   * Called with the whole new list when a condition is added, edited or
   * removed.
   */
  onConditionsChange?: (conditions: Revenue1Condition[]) => void
  /** Renders the primary create button; called when it is pressed. */
  onCreate?: () => void
  /** Renders Salvar visualização; called when it is chosen. */
  onSaveView?: () => void
  /**
   * The table instance whose sort, columns, density and filters the toolbar
   * menus read and change.
   */
  table: UseDataGridReturn<Revenue1Renewal>['table']
}

/**
 * Toolbar of `Revenue1`: the heading on the left and the controls (search, view
 * settings menu and the action buttons) on the right. The block builds it from
 * its own props, so it is not meant to be mounted alone.
 */
export function Revenue1Toolbar({
  conditions,
  labels,
  left,
  onConditionsChange,
  onCreate,
  onSaveView,
  table,
}: Readonly<Revenue1ToolbarProps>) {
  const activeFilterCount = conditions.filter(isConditionComplete).length

  return (
    <GridToolbar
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
              <DataGridColumnsSubmenu
                label={labels.columnsMenu}
                table={table}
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
