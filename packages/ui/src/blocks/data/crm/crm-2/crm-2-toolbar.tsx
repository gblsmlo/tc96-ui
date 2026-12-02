import {
  ArchiveIcon,
  ArrowsDownUpIcon,
  FunnelSimpleIcon,
  MegaphoneIcon,
  ShapesIcon,
  TagIcon,
  UserIcon,
} from '@phosphor-icons/react'
import { MenuSeparator } from '@tc96/ui/menu'
import {
  FilterCheckboxSubmenu,
  FilterRadioSubmenu,
} from '@tc96/ui/patterns/collection/shared/components/collection-filter-submenu'
import { CollectionSearchField } from '@tc96/ui/patterns/collection/shared/components/collection-search-field'
import { SortRadioSubmenu } from '@tc96/ui/patterns/collection/shared/components/collection-sort-submenu'
import { ViewSettingsSection } from '@tc96/ui/patterns/view-settings/components'
import type { ReactNode } from 'react'
import { DataCollectionSettingsToolbar } from '../../shared/collection/data-collection-settings-toolbar'
import { DataCollectionToolbarButton } from '../../shared/collection/data-collection-toolbar'
import {
  crm2ArchivedChoices,
  crm2Groupings,
  crm2Modes,
  crm2Origins,
  crm2Sorts,
} from './crm-2-options'
import type {
  Crm2Archived,
  Crm2GroupBy,
  Crm2Labels,
  Crm2Mode,
  Crm2Option,
  Crm2Origin,
  Crm2Person,
  Crm2Sort,
  Crm2Stage,
} from './types'

export interface Crm2ToolbarProps {
  /** Whether archived records show: `null` or `exclude` hides them. */
  archivedFilter: Crm2Archived | null
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy: Crm2GroupBy
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: Crm2Labels
  /** Content of the left toolbar slot. */
  left?: ReactNode
  /** Shows the loading state. */
  loading: boolean
  /** The active layout. The block keeps it locally when absent. */
  mode: Crm2Mode
  /** Called with the new archived filter when the user changes it. */
  onArchivedFilterChange?: (archived: Crm2Archived | null) => void
  /** Called when the user clicks the primary create action; the action shows only when set. */
  onCreate?: () => void
  /** Called with the new grouping when the user changes it. */
  onGroupByChange: (groupBy: Crm2GroupBy) => void
  /** Called with the new layout when the user changes it. */
  onModeChange: (mode: Crm2Mode) => void
  /** Called with the new origin filter when the user changes it. */
  onOriginFilterChange?: (origin: Crm2Origin | null) => void
  /** Called with the new owner id, or `null`, when the user changes the owner filter. */
  onOwnerFilterChange: (ownerId: string | null) => void
  /** Called with the current settings when the user saves the preference; the action shows only when set. */
  onSavePreference?: () => void
  /** Called with the new search text when the user types; the search field shows only when set. */
  onSearchChange?: (search: string) => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: Crm2Sort) => void
  /** Called with the new stage filter when the user changes it. */
  onStageFilterChange: (stageId: string | null) => void
  /** Called with the new tag filter when the user changes it. */
  onTagFilterChange: (tagIds: string[]) => void
  /** The active origin filter. */
  originFilter: Crm2Origin | null
  /** Id of the owner the list is filtered by; `null` means every owner. */
  ownerFilter: string | null
  /** Owner catalog for the Responsável filter and the owner cells. */
  owners: readonly Crm2Person[]
  /** Shows skeleton rows in the owner catalog while it loads. */
  ownersLoading: boolean
  /** The search text. The block keeps it locally when absent. */
  search: string
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort: Crm2Sort
  /** Stages the list is filtered by; empty means every stage. */
  stageFilter: string | null
  /** Stage catalog: one board column per active stage. */
  stages: readonly Crm2Stage[]
  /** Shows skeleton rows in the stage catalog while it loads. */
  stagesLoading: boolean
  /** Ids of the tags the list is filtered by; empty means no filter. */
  tagFilter: readonly string[]
  /** Tag catalog for the Tags column and the tag filter. */
  tags: readonly Crm2Option[]
  /** Shows skeleton rows in the tag catalog while it loads. */
  tagsLoading: boolean
}

const optionsOf = (items: readonly Crm2Option[]) =>
  items.map((item) => [item.id, item.label] as const)

const pick = <TValue extends string>(
  values: readonly TValue[],
  value: string,
): TValue | null => values.find((item) => item === value) ?? null

/** Toolbar of `Crm2`: composes the collection toolbar, the view settings menu and the primary action. Reports every change through its callbacks; it never filters or fetches. */
export function Crm2Toolbar({
  archivedFilter,
  groupBy,
  labels,
  left,
  loading,
  mode,
  onArchivedFilterChange,
  onCreate,
  onGroupByChange,
  onModeChange,
  onOriginFilterChange,
  onOwnerFilterChange,
  onSavePreference,
  onSearchChange,
  onSortChange,
  onStageFilterChange,
  onTagFilterChange,
  originFilter,
  ownerFilter,
  owners,
  ownersLoading,
  search,
  sort,
  stageFilter,
  stages,
  stagesLoading,
  tagFilter,
  tags,
  tagsLoading,
}: Readonly<Crm2ToolbarProps>) {
  const isBoard = mode === 'kanban'
  const showStage = stages.length > 0 || stagesLoading
  const showOwner = owners.length > 0 || ownersLoading
  const showOrigin = Boolean(onOriginFilterChange)
  const showTags = tags.length > 0 || tagsLoading
  const showArchived = Boolean(onArchivedFilterChange) && !isBoard
  const showSort = Boolean(onSortChange) && !isBoard
  const archivedValue =
    archivedFilter && archivedFilter !== 'exclude' ? archivedFilter : ''
  const hasFilters =
    showStage || showOwner || showOrigin || showTags || showArchived

  const activeFilterCount =
    (showStage && stageFilter ? 1 : 0) +
    (showOwner && ownerFilter ? 1 : 0) +
    (showOrigin && originFilter ? 1 : 0) +
    (showTags && tagFilter.length > 0 ? 1 : 0) +
    (showArchived && archivedValue ? 1 : 0)

  return (
    <DataCollectionSettingsToolbar<Crm2Mode>
      actions={
        onCreate ? (
          <DataCollectionToolbarButton onClick={onCreate} variant="default">
            {labels.create}
          </DataCollectionToolbarButton>
        ) : null
      }
      activeFilterCount={activeFilterCount}
      labels={labels}
      left={left}
      loading={loading}
      mode={mode}
      modeLabels={labels.modes}
      modes={crm2Modes}
      onClearFilters={() => {
        if (showStage) onStageFilterChange(null)
        if (showOwner) onOwnerFilterChange(null)
        if (showOrigin) onOriginFilterChange?.(null)
        if (showTags) onTagFilterChange([])
        if (showArchived) onArchivedFilterChange?.(null)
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
      {isBoard ? (
        <ViewSettingsSection label={labels.grouping}>
          <SortRadioSubmenu<Crm2GroupBy>
            icon={ShapesIcon}
            label={labels.groupBy}
            onValueChange={onGroupByChange}
            options={crm2Groupings.map(
              (item) => [item, labels.groupings[item]] as const,
            )}
            value={groupBy}
          />
        </ViewSettingsSection>
      ) : null}
      {showSort && onSortChange ? (
        <ViewSettingsSection label={labels.sort}>
          <SortRadioSubmenu<Crm2Sort>
            icon={ArrowsDownUpIcon}
            label={labels.sortBy}
            onValueChange={onSortChange}
            options={crm2Sorts.map(
              (item) => [item, labels.sorts[item]] as const,
            )}
            value={sort}
          />
        </ViewSettingsSection>
      ) : null}
      {(isBoard || showSort) && hasFilters ? <MenuSeparator /> : null}
      {hasFilters ? (
        <ViewSettingsSection label={labels.filters}>
          {showStage ? (
            <FilterRadioSubmenu
              clearLabel={labels.allStages}
              icon={FunnelSimpleIcon}
              label={labels.columns.stage}
              loading={stagesLoading}
              onValueChange={(value) => onStageFilterChange(value || null)}
              options={optionsOf(stages)}
              value={stageFilter ?? ''}
            />
          ) : null}
          {showOwner ? (
            <FilterRadioSubmenu
              clearLabel={labels.allOwners}
              icon={UserIcon}
              label={labels.columns.owner}
              loading={ownersLoading}
              onValueChange={(value) => onOwnerFilterChange(value || null)}
              options={optionsOf(owners)}
              value={ownerFilter ?? ''}
            />
          ) : null}
          {showOrigin ? (
            <FilterRadioSubmenu
              clearLabel={labels.allOrigins}
              icon={MegaphoneIcon}
              label={labels.columns.origin}
              onValueChange={(value) =>
                onOriginFilterChange?.(pick(crm2Origins, value))
              }
              options={crm2Origins.map(
                (item) => [item, labels.origins[item]] as const,
              )}
              value={originFilter ?? ''}
            />
          ) : null}
          {showTags ? (
            <FilterCheckboxSubmenu
              icon={TagIcon}
              label={labels.columns.tags}
              loading={tagsLoading}
              onValueChange={onTagFilterChange}
              options={optionsOf(tags)}
              value={tagFilter}
            />
          ) : null}
          {showArchived ? (
            <FilterRadioSubmenu
              clearLabel={labels.archivedOptions.exclude}
              icon={ArchiveIcon}
              label={labels.archivedFilter}
              onValueChange={(value) =>
                onArchivedFilterChange?.(pick(crm2ArchivedChoices, value))
              }
              options={crm2ArchivedChoices.map(
                (item) => [item, labels.archivedOptions[item]] as const,
              )}
              value={archivedValue}
            />
          ) : null}
        </ViewSettingsSection>
      ) : null}
    </DataCollectionSettingsToolbar>
  )
}
