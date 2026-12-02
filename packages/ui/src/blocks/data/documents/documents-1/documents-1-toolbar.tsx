import {
  ArrowsDownUpIcon,
  FileTextIcon,
  ListBulletsIcon,
} from '@phosphor-icons/react'
import { MenuSeparator } from '@tc96/ui/menu'
import {
  FilterCheckboxSubmenu,
  FilterRadioSubmenu,
} from '@tc96/ui/patterns/collection/shared/components/collection-filter-submenu'
import { CollectionSearchField } from '@tc96/ui/patterns/collection/shared/components/collection-search-field'
import { ViewSettingsSection } from '@tc96/ui/patterns/view-settings/components'
import type { ReactNode } from 'react'
import { DataCollectionSettingsToolbar } from '../../shared/collection/data-collection-settings-toolbar'
import {
  Documents1CreateMenu,
  type Documents1CreateMenuProps,
  hasDocuments1Create,
} from './documents-1-create-menu'
import {
  documents1Groupings,
  documents1Modes,
  documents1Sorts,
  documents1Types,
} from './documents-1-options'
import type {
  Documents1GroupBy,
  Documents1Labels,
  Documents1Mode,
  Documents1Sort,
  Documents1Type,
} from './types'

export interface Documents1ToolbarProps
  extends Omit<Documents1CreateMenuProps, 'labels'> {
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy: Documents1GroupBy | null
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: Documents1Labels
  /** Content of the left toolbar slot. */
  left: ReactNode
  /** Shows the loading state. */
  loading: boolean
  /** The active layout. The block keeps it locally when absent. */
  mode: Documents1Mode
  /** Called with the new grouping when the user changes it. */
  onGroupByChange?: (groupBy: Documents1GroupBy | null) => void
  /** Called with the new layout when the user changes it. */
  onModeChange: (mode: Documents1Mode) => void
  /** Called with the current settings when the user saves the preference; the action shows only when set. */
  onSavePreference?: () => void
  /** Called with the new search text when the user types; the search field shows only when set. */
  onSearchChange?: (search: string) => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: Documents1Sort | null) => void
  /** Called with the new type filter when the user changes it. */
  onTypeFilterChange?: (types: Documents1Type[]) => void
  /** The search text. The block keeps it locally when absent. */
  search: string
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort: Documents1Sort | null
  /** The active type filter. */
  typeFilter: readonly Documents1Type[]
}

const pick = <TValue extends string>(
  values: readonly TValue[],
  value: string,
): TValue | null => values.find((item) => item === value) ?? null

/** Toolbar of `Documents1`: composes the collection toolbar, the view settings menu and the primary action. Reports every change through its callbacks; it never filters or fetches. */
export function Documents1Toolbar({
  accept,
  groupBy,
  labels,
  left,
  loading,
  mode,
  onCreateLink,
  onCreateNote,
  onCreatePage,
  onGroupByChange,
  onModeChange,
  onSavePreference,
  onSearchChange,
  onSortChange,
  onTypeFilterChange,
  onUpload,
  search,
  sort,
  typeFilter,
}: Readonly<Documents1ToolbarProps>) {
  const showSearch = Boolean(onSearchChange)
  const activeFilterCount =
    (showSearch && search.trim() ? 1 : 0) +
    (onTypeFilterChange && typeFilter.length > 0 ? 1 : 0)
  const create = { onCreateLink, onCreateNote, onCreatePage, onUpload }

  return (
    <DataCollectionSettingsToolbar<Documents1Mode>
      actions={
        hasDocuments1Create(create) ? (
          <Documents1CreateMenu accept={accept} labels={labels} {...create} />
        ) : null
      }
      activeFilterCount={activeFilterCount}
      labels={labels}
      left={left}
      loading={loading}
      mode={mode}
      modeLabels={labels.modes}
      modes={documents1Modes}
      onClearFilters={() => {
        if (showSearch && search) onSearchChange?.('')
        onTypeFilterChange?.([])
      }}
      onModeChange={onModeChange}
      onSavePreference={onSavePreference}
      savePreferenceLabel={labels.savePreference}
      search={
        onSearchChange ? (
          <CollectionSearchField
            label={labels.search}
            onCommit={onSearchChange}
            placeholder={labels.search}
            value={search}
          />
        ) : null
      }
    >
      {onSortChange ? (
        <ViewSettingsSection label={labels.sort}>
          <FilterRadioSubmenu
            clearLabel={labels.defaultSort}
            icon={ArrowsDownUpIcon}
            label={labels.sortBy}
            onValueChange={(value) =>
              onSortChange(pick(documents1Sorts, value))
            }
            options={documents1Sorts.map(
              (item) => [item, labels.sorts[item]] as const,
            )}
            value={sort ?? ''}
          />
        </ViewSettingsSection>
      ) : null}
      {onSortChange && onGroupByChange ? <MenuSeparator /> : null}
      {onGroupByChange ? (
        <ViewSettingsSection label={labels.group}>
          <FilterRadioSubmenu
            clearLabel={labels.noGrouping}
            icon={ListBulletsIcon}
            label={labels.groupBy}
            onValueChange={(value) =>
              onGroupByChange(pick(documents1Groupings, value))
            }
            options={documents1Groupings.map(
              (item) => [item, labels.groupings[item]] as const,
            )}
            value={groupBy ?? ''}
          />
        </ViewSettingsSection>
      ) : null}
      {(onSortChange || onGroupByChange) && onTypeFilterChange ? (
        <MenuSeparator />
      ) : null}
      {onTypeFilterChange ? (
        <ViewSettingsSection label={labels.filters}>
          <FilterCheckboxSubmenu<Documents1Type>
            clearLabel={labels.allTypes}
            icon={FileTextIcon}
            label={labels.columns.type}
            onValueChange={onTypeFilterChange}
            options={documents1Types.map(
              (item) => [item, labels.types[item]] as const,
            )}
            value={typeFilter}
          />
        </ViewSettingsSection>
      ) : null}
    </DataCollectionSettingsToolbar>
  )
}
