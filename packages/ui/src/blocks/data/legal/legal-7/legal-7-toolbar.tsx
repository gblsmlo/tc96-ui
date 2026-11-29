import { ArrowsDownUpIcon, BankIcon, ScalesIcon } from '@phosphor-icons/react'
import { MenuSeparator } from '@tc96/ui/menu'
import {
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/ui/patterns/view-settings/components'
import type { ReactNode } from 'react'
import { DataCollectionSettingsToolbar } from '../../shared/collection/data-collection-settings-toolbar'
import { LegalSingleFilterSubmenu, legalAllValue } from '../shared'
import {
  legal7LawsuitFilters,
  legal7Modes,
  legal7Sorts,
} from './legal-7-options'
import type {
  Legal7Labels,
  Legal7LawsuitFilter,
  Legal7Mode,
  Legal7Sort,
} from './types'

export interface Legal7ToolbarProps {
  labels: Legal7Labels
  lawsuitFilter: Legal7LawsuitFilter | null
  left?: ReactNode
  loading: boolean
  mode: Legal7Mode
  onLawsuitFilterChange: (filter: Legal7LawsuitFilter | null) => void
  onModeChange: (mode: Legal7Mode) => void
  onSavePreference?: () => void
  onSortChange: (sort: Legal7Sort) => void
  onTribunalFilterChange: (tribunal: string | null) => void
  sort: Legal7Sort
  tribunalFilter: string | null
  tribunals: readonly string[]
  tribunalsLoading: boolean
}

export function Legal7Toolbar({
  labels,
  lawsuitFilter,
  left,
  loading,
  mode,
  onLawsuitFilterChange,
  onModeChange,
  onSavePreference,
  onSortChange,
  onTribunalFilterChange,
  sort,
  tribunalFilter,
  tribunals,
  tribunalsLoading,
}: Readonly<Legal7ToolbarProps>) {
  const tribunalOptions = [
    ...new Set([...tribunals, ...(tribunalFilter ? [tribunalFilter] : [])]),
  ].map((name) => ({ id: name, label: name }))

  return (
    <DataCollectionSettingsToolbar<Legal7Mode>
      activeFilterCount={(lawsuitFilter ? 1 : 0) + (tribunalFilter ? 1 : 0)}
      labels={labels}
      left={left}
      loading={loading}
      mode={mode}
      modeLabels={labels.modes}
      modes={legal7Modes}
      onClearFilters={() => {
        onLawsuitFilterChange(null)
        onTribunalFilterChange(null)
      }}
      onModeChange={onModeChange}
      onSavePreference={onSavePreference}
      savePreferenceLabel={labels.savePreference}
    >
      <ViewSettingsSection label={labels.display}>
        <ViewSettingsSubmenu
          icon={ArrowsDownUpIcon}
          label={labels.sortBy}
          onValueChange={onSortChange}
          options={legal7Sorts.map((item) => ({
            label: labels.sorts[item],
            value: item,
          }))}
          value={sort}
        />
      </ViewSettingsSection>
      <MenuSeparator />
      <ViewSettingsSection label={labels.filters}>
        <ViewSettingsSubmenu
          icon={ScalesIcon}
          label={labels.lawsuit}
          onValueChange={(value) =>
            onLawsuitFilterChange(
              legal7LawsuitFilters.find((item) => item === value) ?? null,
            )
          }
          options={[
            { label: labels.allLawsuits, value: legalAllValue },
            ...legal7LawsuitFilters.map((item) => ({
              label: labels.lawsuitFilters[item],
              value: item as string,
            })),
          ]}
          value={lawsuitFilter ?? legalAllValue}
        />
        <LegalSingleFilterSubmenu
          allLabel={labels.allTribunals}
          icon={BankIcon}
          label={labels.tribunal}
          loading={tribunalsLoading}
          onValueChange={onTribunalFilterChange}
          options={tribunalOptions}
          value={tribunalFilter}
        />
      </ViewSettingsSection>
    </DataCollectionSettingsToolbar>
  )
}
