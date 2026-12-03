import {
  ArrowsDownUpIcon,
  FileTextIcon,
  ListBulletsIcon,
  UserCircleIcon,
} from '@phosphor-icons/react'
import { MenuSeparator } from '@tc96/ui/menu'
import {
  FilterCheckboxSubmenu,
  FilterRadioSubmenu,
} from '@tc96/ui/patterns/collection/shared/components/collection-filter-submenu'
import { ViewSettingsSection } from '@tc96/ui/patterns/view-settings/components'
import type { ReactNode } from 'react'
import { DataCollectionSettingsToolbar } from '../shared/collection/data-collection-settings-toolbar'
import {
  DocumentsCreateMenu,
  type DocumentsCreateMenuProps,
  hasDocumentsCreate,
} from './documents-create-menu'
import {
  documentsGroupings,
  documentsModes,
  documentsSorts,
  documentsTypes,
} from './documents-options'
import type {
  DocumentsGroupBy,
  DocumentsLabels,
  DocumentsMode,
  DocumentsPerson,
  DocumentsSort,
  DocumentsType,
} from './types'

export interface DocumentsToolbarProps
  extends Omit<DocumentsCreateMenuProps, 'labels'> {
  /** Id of the person the records are filtered by in Criado por; `null` means everyone. */
  creatorFilter: string | null
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy: DocumentsGroupBy | null
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: DocumentsLabels
  /** Content of the left toolbar slot. */
  left: ReactNode
  /** Shows the loading state. */
  loading: boolean
  /** The active layout. The block keeps it locally when absent. */
  mode: DocumentsMode
  /** Called with the new creator id, or `null`, when the user changes the Criado por filter; the filter shows only when set. */
  onCreatorFilterChange?: (creatorId: string | null) => void
  /** Called with the new grouping when the user changes it. */
  onGroupByChange?: (groupBy: DocumentsGroupBy | null) => void
  /** Called with the new layout when the user changes it. */
  onModeChange: (mode: DocumentsMode) => void
  /** Called with the current settings when the user saves the preference; the action shows only when set. */
  onSavePreference?: () => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: DocumentsSort | null) => void
  /** Called with the new type filter when the user changes it. */
  onTypeFilterChange?: (types: DocumentsType[]) => void
  /** People offered in the Criado por filter. */
  people: readonly DocumentsPerson[]
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort: DocumentsSort | null
  /** The active type filter. */
  typeFilter: readonly DocumentsType[]
}

const pick = <TValue extends string>(
  values: readonly TValue[],
  value: string,
): TValue | null => values.find((item) => item === value) ?? null

/** Toolbar of `Documents`: composes the collection toolbar, the view settings menu and the primary action. Reports every change through its callbacks; it never filters or fetches. */
export function DocumentsToolbar({
  accept,
  creatorFilter,
  groupBy,
  labels,
  left,
  loading,
  mode,
  onCreateLink,
  onCreateNote,
  onCreatePage,
  onCreatorFilterChange,
  onGroupByChange,
  onModeChange,
  onSavePreference,
  onSortChange,
  onTypeFilterChange,
  onUpload,
  people,
  sort,
  typeFilter,
}: Readonly<DocumentsToolbarProps>) {
  const activeFilterCount =
    (onCreatorFilterChange && creatorFilter ? 1 : 0) +
    (onTypeFilterChange && typeFilter.length > 0 ? 1 : 0)
  const filters = Boolean(onTypeFilterChange || onCreatorFilterChange)
  const create = { onCreateLink, onCreateNote, onCreatePage, onUpload }

  return (
    <DataCollectionSettingsToolbar<DocumentsMode>
      actions={
        hasDocumentsCreate(create) ? (
          <DocumentsCreateMenu accept={accept} labels={labels} {...create} />
        ) : null
      }
      activeFilterCount={activeFilterCount}
      labels={labels}
      left={left}
      loading={loading}
      mode={mode}
      modeLabels={labels.modes}
      modes={documentsModes}
      onClearFilters={() => {
        onCreatorFilterChange?.(null)
        onTypeFilterChange?.([])
      }}
      onModeChange={onModeChange}
      onSavePreference={onSavePreference}
      savePreferenceLabel={labels.savePreference}
    >
      {onSortChange ? (
        <ViewSettingsSection label={labels.sort}>
          <FilterRadioSubmenu
            clearLabel={labels.defaultSort}
            icon={ArrowsDownUpIcon}
            label={labels.sortBy}
            onValueChange={(value) => onSortChange(pick(documentsSorts, value))}
            options={documentsSorts.map(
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
              onGroupByChange(pick(documentsGroupings, value))
            }
            options={documentsGroupings.map(
              (item) => [item, labels.groupings[item]] as const,
            )}
            value={groupBy ?? ''}
          />
        </ViewSettingsSection>
      ) : null}
      {(onSortChange || onGroupByChange) && filters ? <MenuSeparator /> : null}
      {filters ? (
        <ViewSettingsSection label={labels.filters}>
          {onTypeFilterChange ? (
            <FilterCheckboxSubmenu<DocumentsType>
              clearLabel={labels.allTypes}
              icon={FileTextIcon}
              label={labels.columns.type}
              onValueChange={onTypeFilterChange}
              options={documentsTypes.map(
                (item) => [item, labels.types[item]] as const,
              )}
              value={typeFilter}
            />
          ) : null}
          {onCreatorFilterChange ? (
            <FilterRadioSubmenu
              clearLabel={labels.allCreators}
              icon={UserCircleIcon}
              label={labels.columns.createdBy}
              onValueChange={(value) => onCreatorFilterChange(value || null)}
              options={people.map(
                (person) => [person.id, person.label] as const,
              )}
              value={creatorFilter ?? ''}
            />
          ) : null}
        </ViewSettingsSection>
      ) : null}
    </DataCollectionSettingsToolbar>
  )
}
