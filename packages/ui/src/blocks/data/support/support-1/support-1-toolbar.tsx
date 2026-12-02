import {
  DownloadSimpleIcon,
  FunnelSimpleIcon,
  StackIcon,
} from '@phosphor-icons/react'
import { MenuSeparator } from '@tc96/ui/menu'
import { FilterRadioSubmenu } from '@tc96/ui/patterns/collection/shared/components/collection-filter-submenu'
import { DataGridColumnsSubmenu } from '@tc96/ui/patterns/data-grid/components/data-grid-columns-submenu'
import { DataGridDensitySubmenu } from '@tc96/ui/patterns/data-grid/components/data-grid-density-submenu'
import { DataGridSortSubmenu } from '@tc96/ui/patterns/data-grid/components/data-grid-sort-submenu'
import type { UseDataGridReturn } from '@tc96/ui/patterns/data-grid/hooks/use-data-grid'
import {
  ViewSettings,
  ViewSettingsSection,
} from '@tc96/ui/patterns/view-settings/components'
import type { ReactNode } from 'react'
import { GridToolbar, GridToolbarButton } from '../../shared/grid/grid-toolbar'
import { support1Queues, support1Statuses } from './support-1-options'
import type {
  Support1Labels,
  Support1Queue,
  Support1Status,
  Support1Ticket,
} from './types'

export interface Support1ToolbarProps {
  /** Resolved texts of the block, with every key present. */
  labels: Support1Labels
  /** Content of the toolbar left slot: the heading of the block. */
  left: ReactNode
  /** Renders the primary create button; called when it is pressed. */
  onCreate?: () => void
  /** Renders the Exportar CSV button. */
  onExport?: () => void
  /** Called with the chosen queue, or `null` to show every queue. */
  onQueueChange: (queue: Support1Queue | null) => void
  /** Renders Salvar visualização; called when it is chosen. */
  onSaveView?: () => void
  /** Called with the chosen status, or `null` to show every status. */
  onStatusChange: (status: Support1Status | null) => void
  /** The active queue; `null` for every queue. */
  queue: Support1Queue | null
  /** The active status filter; `null` for every status. */
  status: Support1Status | null
  /**
   * The table instance whose sort, columns, density and filters the toolbar
   * menus read and change.
   */
  table: UseDataGridReturn<Support1Ticket>['table']
}

/**
 * Toolbar of `Support1`: the heading on the left and the controls (search, view
 * settings menu and the action buttons) on the right. The block builds it from
 * its own props, so it is not meant to be mounted alone.
 */
export function Support1Toolbar({
  labels,
  left,
  onCreate,
  onExport,
  onQueueChange,
  onSaveView,
  onStatusChange,
  queue,
  status,
  table,
}: Readonly<Support1ToolbarProps>) {
  const activeFilterCount = (queue ? 1 : 0) + (status ? 1 : 0)

  return (
    <GridToolbar
      aria-label={labels.toolbar}
      left={left}
      right={
        <>
          <ViewSettings
            activeFilterCount={activeFilterCount}
            formatTriggerLabel={labels.filterCount}
            clearLabel={labels.clearFilters}
            label={labels.display}
            onClearFilters={() => {
              onQueueChange(null)
              onStatusChange(null)
            }}
            onSavePreference={onSaveView}
            savePreferenceLabel={labels.saveView}
          >
            <ViewSettingsSection label={labels.display}>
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
            <MenuSeparator />
            <ViewSettingsSection label={labels.filters}>
              <FilterRadioSubmenu
                clearLabel={labels.allQueues}
                icon={StackIcon}
                label={labels.queue}
                onValueChange={(value) =>
                  onQueueChange(value ? (value as Support1Queue) : null)
                }
                options={support1Queues.map(
                  (id) => [id, labels.queues[id]] as const,
                )}
                value={queue ?? ''}
              />
              <FilterRadioSubmenu
                clearLabel={labels.allStatuses}
                icon={FunnelSimpleIcon}
                label={labels.status}
                onValueChange={(value) =>
                  onStatusChange(value ? (value as Support1Status) : null)
                }
                options={support1Statuses.map(
                  (id) => [id, labels.statuses[id]] as const,
                )}
                value={status ?? ''}
              />
            </ViewSettingsSection>
          </ViewSettings>
          {onExport ? (
            <GridToolbarButton onClick={onExport} variant="ghost">
              <DownloadSimpleIcon aria-hidden="true" />
              {labels.export}
            </GridToolbarButton>
          ) : null}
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
