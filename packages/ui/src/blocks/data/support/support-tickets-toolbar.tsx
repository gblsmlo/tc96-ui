import {
  DownloadSimpleIcon,
  FunnelSimpleIcon,
  StackIcon,
} from '@phosphor-icons/react'
import { MenuSeparator } from '@tc96/ui/menu'
import { FilterRadioSubmenu } from '@tc96/ui/patterns/collection/shared/components/collection-filter-submenu'
import { DataGridDensitySubmenu } from '@tc96/ui/patterns/data-grid/components/data-grid-density-submenu'
import { DataGridSearch } from '@tc96/ui/patterns/data-grid/components/data-grid-search'
import { DataGridSortSubmenu } from '@tc96/ui/patterns/data-grid/components/data-grid-sort-submenu'
import { DataTableColumnsSubmenu } from '@tc96/ui/patterns/data-table/data-table-columns-submenu'
import type { DataTableTable } from '@tc96/ui/patterns/data-table/data-table-features'
import {
  ViewSettings,
  ViewSettingsSection,
} from '@tc96/ui/patterns/view-settings/components'
import type { ReactNode } from 'react'
import { TableToolbar, TableToolbarButton } from '../shared/table/table-toolbar'
import {
  supportTicketsQueues,
  supportTicketsStatuses,
} from './support-tickets-options'
import type {
  SupportQueue,
  SupportStatus,
  SupportTicket,
  SupportTicketsLabels,
} from './types'

export interface SupportTicketsToolbarProps {
  /** Resolved texts of the block, with every key present. */
  labels: SupportTicketsLabels
  /** Content of the toolbar left slot: the heading of the block. */
  left: ReactNode
  /** Renders the primary create button; called when it is pressed. */
  onCreate?: () => void
  /** Renders the Exportar CSV button. */
  onExport?: () => void
  /** Called with the chosen queue, or `null` to show every queue. */
  onQueueChange: (queue: SupportQueue | null) => void
  /** Renders Salvar visualização; called when it is chosen. */
  onSaveView?: () => void
  /** Called with the chosen status, or `null` to show every status. */
  onStatusChange: (status: SupportStatus | null) => void
  /** The active queue; `null` for every queue. */
  queue: SupportQueue | null
  /** The active status filter; `null` for every status. */
  status: SupportStatus | null
  /**
   * The table instance whose sort, columns, density and filters the toolbar
   * menus read and change.
   */
  table: DataTableTable<SupportTicket>
}

/**
 * Toolbar of `SupportTickets`: the heading on the left and the controls (search, view
 * settings menu and the action buttons) on the right. The block builds it from
 * its own props, so it is not meant to be mounted alone.
 */
export function SupportTicketsToolbar({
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
}: Readonly<SupportTicketsToolbarProps>) {
  const activeFilterCount = (queue ? 1 : 0) + (status ? 1 : 0)

  return (
    <TableToolbar
      aria-label={labels.toolbar}
      left={left}
      right={
        <>
          <DataGridSearch
            aria-label={labels.search}
            className="w-40 sm:w-64"
            placeholder={labels.search}
            table={table}
          />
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
              <DataTableColumnsSubmenu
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
                  onQueueChange(value ? (value as SupportQueue) : null)
                }
                options={supportTicketsQueues.map(
                  (id) => [id, labels.queues[id]] as const,
                )}
                value={queue ?? ''}
              />
              <FilterRadioSubmenu
                clearLabel={labels.allStatuses}
                icon={FunnelSimpleIcon}
                label={labels.status}
                onValueChange={(value) =>
                  onStatusChange(value ? (value as SupportStatus) : null)
                }
                options={supportTicketsStatuses.map(
                  (id) => [id, labels.statuses[id]] as const,
                )}
                value={status ?? ''}
              />
            </ViewSettingsSection>
          </ViewSettings>
          {onExport ? (
            <TableToolbarButton onClick={onExport}>
              <DownloadSimpleIcon aria-hidden="true" />
              {labels.export}
            </TableToolbarButton>
          ) : null}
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
