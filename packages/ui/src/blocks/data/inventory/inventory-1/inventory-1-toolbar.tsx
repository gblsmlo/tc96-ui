import { PlusIcon } from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import { FilterRadioSubmenu } from '@tc96/ui/patterns/collection/shared/components/collection-filter-submenu'
import { DataGridSearch } from '@tc96/ui/patterns/data-grid/components/data-grid-search'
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
import type { Inventory1Row } from './inventory-1-cells'
import { inventory1Statuses } from './inventory-1-options'
import type { Inventory1Labels } from './types'

export interface Inventory1ToolbarProps {
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: Inventory1Labels
  /** Called when the user adds a record; Adicionar shows only when set. */
  onAdd?: () => void
  /** Props of the table layout. */
  table: UseDataGridReturn<Inventory1Row>['table']
}

/** Toolbar of `Inventory1`: composes the collection toolbar, the view settings menu and the primary action. Reports every change through its callbacks; it never filters or fetches. */
export function Inventory1Toolbar({
  labels,
  onAdd,
  table,
}: Readonly<Inventory1ToolbarProps>) {
  const statusColumn = table.getColumn('status')
  const statusFilter = (statusColumn?.getFilterValue() as string) ?? ''
  const setStatusFilter = (value: string) => {
    statusColumn?.setFilterValue(value || undefined)
    table.setPageIndex(0)
  }

  return (
    <GridToolbar
      aria-label={labels.toolbar}
      left={
        <CollectionToolbarHeading>
          <CollectionToolbarTitle>{labels.title}</CollectionToolbarTitle>
          <CollectionToolbarDescription>
            {labels.description}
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
            activeFilterCount={statusFilter ? 1 : 0}
            clearLabel={labels.clearFilters}
            formatTriggerLabel={labels.viewWithFilters}
            label={labels.view}
            onClearFilters={() => setStatusFilter('')}
          >
            <ViewSettingsSection label={labels.filters}>
              <FilterRadioSubmenu
                clearLabel={labels.allStatuses}
                icon={propertyIcons.status}
                label={labels.statusFilter}
                onValueChange={setStatusFilter}
                options={inventory1Statuses.map((status) => [
                  status,
                  labels.statuses[status],
                ])}
                value={statusFilter}
              />
            </ViewSettingsSection>
          </ViewSettings>
          {onAdd ? (
            <GridToolbarButton onClick={onAdd}>
              <PlusIcon aria-hidden="true" />
              {labels.addProduct}
            </GridToolbarButton>
          ) : null}
        </>
      }
    />
  )
}
