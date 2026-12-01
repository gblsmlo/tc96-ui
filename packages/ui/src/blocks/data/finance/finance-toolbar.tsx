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
  columns: readonly FinanceToolbarColumn[]
  createLabel: string
  exportDisabled: boolean
  exportLabel: string
  extraFilters: readonly FinanceExtraFilter[]
  groupBy: FinanceGroupBy | null
  groupings: readonly { id: FinanceGroupBy; label: string }[]
  labels: FinanceLabels
  left: ReactNode
  loading: boolean
  onCreate?: () => void
  onExport?: () => void
  onGroupByChange?: (groupBy: FinanceGroupBy | null) => void
  onOwnerFilterChange: (ownerId: string | null) => void
  onSavePreference?: () => void
  onSortChange?: (sort: string | null) => void
  onStageFilterChange: (stageIds: string[]) => void
  onVisibleColumnsChange: (columnIds: string[]) => void
  ownerFilter: string | null
  owners: readonly FinancePerson[]
  ownersLoading: boolean
  sort: string | null
  sorts: readonly { id: string; label: string }[]
  stageFilter: readonly string[]
  stageLabel: string | null
  stages: readonly FinanceStageOption[]
  title: string
  toolbarLabel: string
  visibleColumns: ReadonlySet<string>
}

const unset = '__unset__'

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
