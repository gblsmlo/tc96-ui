import {
  ArrowsDownUpIcon,
  DownloadSimpleIcon,
  ListBulletsIcon,
  type Icon as PhosphorIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import { MenuSeparator } from '@tc96/ui/menu'
import {
  ViewSettingsFieldSection,
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/ui/patterns/view-settings/components'
import { ToolbarButton } from '@tc96/ui/toolbar'
import type { ReactNode } from 'react'
import { DataCollectionSettingsToolbar } from '../shared/collection/data-collection-settings-toolbar'
import { DataCollectionToolbarButton } from '../shared/collection/data-collection-toolbar'
import type {
  FinanceExtraFilter,
  FinanceStageOption,
} from './contexts/definition'
import {
  FinanceMultiFilterSubmenu,
  FinanceSingleFilterSubmenu,
} from './finance-filter-submenu'
import { pickFinance } from './finance-options'
import type { FinanceGroupBy, FinanceLabels, FinancePerson } from './types'

export interface FinanceToolbarColumn {
  icon: PhosphorIcon
  id: string
  label: string
}

export interface FinanceToolbarProps {
  /** Column ids in display order. */
  columns: readonly FinanceToolbarColumn[]
  /** Label of the primary create action. */
  createLabel: string
  /** Disables the export action. */
  exportDisabled: boolean
  /** Label of the export action. */
  exportLabel: string
  /** Extra filter submenus rendered in the filter menu. */
  extraFilters: readonly FinanceExtraFilter[]
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy: FinanceGroupBy | null
  /** Groupings the settings menu offers. */
  groupings: readonly { id: FinanceGroupBy; label: string }[]
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: FinanceLabels
  /** Content of the left toolbar slot. */
  left: ReactNode
  /** Shows the loading state. */
  loading: boolean
  /** Called when the user clicks the primary create action; the action shows only when set. */
  onCreate?: () => void
  /** Called when the user exports; the action shows only when set. */
  onExport?: () => void
  /** Called with the new grouping when the user changes it. */
  onGroupByChange?: (groupBy: FinanceGroupBy | null) => void
  /** Called with the new owner id, or `null`, when the user changes the owner filter. */
  onOwnerFilterChange: (ownerId: string | null) => void
  /** Called with the current settings when the user saves the preference; the action shows only when set. */
  onSavePreference?: () => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: string | null) => void
  /** Called with the new stage filter when the user changes it. */
  onStageFilterChange: (stageIds: string[]) => void
  /** Called with the new visible column ids when the user changes them. */
  onVisibleColumnsChange: (columnIds: string[]) => void
  /** Id of the owner the list is filtered by; `null` means every owner. */
  ownerFilter: string | null
  /** Owner catalog for the Responsável filter and the owner cells. */
  owners: readonly FinancePerson[]
  /** Shows skeleton rows in the owner catalog while it loads. */
  ownersLoading: boolean
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort: string | null
  /** Sorts the settings menu offers. */
  sorts: readonly { id: string; label: string }[]
  /** Stages the list is filtered by; empty means every stage. */
  stageFilter: readonly string[]
  /** Label of the stage. */
  stageLabel: string | null
  /** Stage catalog: one board column per active stage. */
  stages: readonly FinanceStageOption[]
  /** Title of the element. */
  title: string
  /** Accessible name of the toolbar. */
  toolbarLabel: string
  /** Ids of the visible columns; the title column is always visible. */
  visibleColumns: ReadonlySet<string>
}

const unset = '__unset__'

/** Toolbar of `Finance`: composes the collection toolbar, the view settings menu and the primary action. Reports every change through its callbacks; it never filters or fetches. */
export function FinanceToolbar({
  columns,
  createLabel,
  exportDisabled,
  exportLabel,
  extraFilters,
  groupBy,
  groupings,
  labels,
  left,
  loading,
  onCreate,
  onExport,
  onGroupByChange,
  onOwnerFilterChange,
  onSavePreference,
  onSortChange,
  onStageFilterChange,
  onVisibleColumnsChange,
  ownerFilter,
  owners,
  ownersLoading,
  sort,
  sorts,
  stageFilter,
  stageLabel,
  stages,
  title,
  toolbarLabel,
  visibleColumns,
}: Readonly<FinanceToolbarProps>) {
  const showSort = Boolean(onSortChange) && sorts.length > 0
  const showGroup = Boolean(onGroupByChange) && groupings.length > 0
  const showDisplay = showSort || showGroup
  const showStage = Boolean(stageLabel) && stages.length > 0
  const showOwner = owners.length > 0 || ownersLoading
  const hasFilters = showStage || showOwner || extraFilters.length > 0
  const showColumns = columns.length > 0

  const activeFilterCount =
    (showStage && stageFilter.length > 0 ? 1 : 0) +
    (showOwner && ownerFilter ? 1 : 0) +
    extraFilters.filter((filter) => filter.allLabel && filter.value).length

  return (
    <DataCollectionSettingsToolbar
      actions={
        onExport || onCreate ? (
          <>
            {onExport ? (
              <ToolbarButton
                disabled={exportDisabled}
                onClick={onExport}
                render={<Button type="button" variant="outline" />}
              >
                <DownloadSimpleIcon aria-hidden="true" />
                {exportLabel}
              </ToolbarButton>
            ) : null}
            {onCreate ? (
              <DataCollectionToolbarButton onClick={onCreate} variant="default">
                {createLabel}
              </DataCollectionToolbarButton>
            ) : null}
          </>
        ) : null
      }
      activeFilterCount={activeFilterCount}
      labels={{ ...labels, title, toolbar: toolbarLabel }}
      left={left}
      loading={loading}
      onClearFilters={() => {
        if (showStage) onStageFilterChange([])
        if (showOwner) onOwnerFilterChange(null)
        for (const filter of extraFilters)
          if (filter.allLabel) filter.onChange(null)
      }}
      onSavePreference={onSavePreference}
      savePreferenceLabel={labels.savePreference}
    >
      {showDisplay ? (
        <ViewSettingsSection label={labels.display}>
          {showSort && onSortChange ? (
            <ViewSettingsSubmenu<string>
              icon={ArrowsDownUpIcon}
              label={labels.sort}
              onValueChange={(value) =>
                onSortChange(value === unset ? null : value)
              }
              options={[
                { label: labels.defaultSort, value: unset },
                ...sorts.map((item) => ({ label: item.label, value: item.id })),
              ]}
              value={sort ?? unset}
            />
          ) : null}
          {showGroup && onGroupByChange ? (
            <ViewSettingsSubmenu<string>
              icon={ListBulletsIcon}
              label={labels.group}
              onValueChange={(value) =>
                onGroupByChange(
                  pickFinance(
                    groupings.map((item) => item.id),
                    value,
                  ),
                )
              }
              options={[
                { label: labels.noGrouping, value: unset },
                ...groupings.map((item) => ({
                  label: item.label,
                  value: item.id,
                })),
              ]}
              value={groupBy ?? unset}
            />
          ) : null}
        </ViewSettingsSection>
      ) : null}
      {showDisplay && (hasFilters || showColumns) ? <MenuSeparator /> : null}
      {hasFilters ? (
        <ViewSettingsSection label={labels.filters}>
          {showStage && stageLabel ? (
            <FinanceMultiFilterSubmenu
              allLabel={labels.allStages}
              icon={propertyIcons.status}
              label={stageLabel}
              onValueChange={onStageFilterChange}
              options={stages}
              summary={labels.selectedCount}
              value={stageFilter}
            />
          ) : null}
          {extraFilters.map((filter) => (
            <FinanceSingleFilterSubmenu
              allLabel={filter.allLabel}
              icon={filter.icon}
              key={filter.id}
              label={filter.label}
              loading={filter.loading}
              onValueChange={filter.onChange}
              options={filter.options}
              value={filter.value}
            />
          ))}
          {showOwner ? (
            <FinanceSingleFilterSubmenu
              allLabel={labels.allOwners}
              icon={propertyIcons.person}
              label={labels.owner}
              loading={ownersLoading}
              onValueChange={onOwnerFilterChange}
              options={owners}
              value={ownerFilter}
            />
          ) : null}
        </ViewSettingsSection>
      ) : null}
      {hasFilters && showColumns ? <MenuSeparator /> : null}
      {showColumns ? (
        <ViewSettingsFieldSection
          fields={columns.map((column) => ({
            icon: column.icon,
            id: column.id,
            label: column.label,
            visible: visibleColumns.has(column.id),
          }))}
          label={labels.visibleColumns}
          onVisibleChange={(id, visible) =>
            onVisibleColumnsChange(
              columns
                .map((column) => column.id)
                .filter((column) =>
                  column === id ? visible : visibleColumns.has(column),
                ),
            )
          }
        />
      ) : null}
    </DataCollectionSettingsToolbar>
  )
}
