import {
  ArchiveIcon,
  ArrowsDownUpIcon,
  BoxArrowUpIcon,
  CalendarDotsIcon,
  HashIcon,
  ListBulletsIcon,
  type Icon as PhosphorIcon,
  ScalesIcon,
  SignpostIcon,
  TagIcon,
  TextTIcon,
  UserIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import { MenuSeparator } from '@tc96/ui/menu'
import { CollectionSearchField } from '@tc96/ui/patterns/collection/shared/components/collection-search-field'
import {
  ViewSettingsFieldSection,
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/ui/patterns/view-settings/components'
import type { ReactNode } from 'react'
import { DataCollectionSettingsToolbar } from '../../shared/collection/data-collection-settings-toolbar'
import { DataCollectionToolbarButton } from '../../shared/collection/data-collection-toolbar'
import { LegalMultiFilterSubmenu, LegalSingleFilterSubmenu } from '../shared'
import {
  legal5ArchivedChoices,
  legal5ArchivedOptions,
  legal5ColumnIds,
  legal5Groupings,
  legal5Poles,
  legal5SituationChoices,
  legal5SituationOptions,
  legal5Sorts,
  legal5ToggleableColumns,
} from './legal-5-options'
import type {
  Legal5Archived,
  Legal5ColumnId,
  Legal5GroupBy,
  Legal5Labels,
  Legal5Mode,
  Legal5Option,
  Legal5Person,
  Legal5Phase,
  Legal5Pole,
  Legal5Situation,
  Legal5Sort,
} from './types'

export interface Legal5ToolbarProps {
  archivedFilter: Legal5Archived | null
  clientFilter: string | null
  clients: readonly Legal5Option[]
  clientsLoading: boolean
  groupBy: Legal5GroupBy | null
  labels: Legal5Labels
  left: ReactNode
  loading: boolean
  mode: Legal5Mode
  modes: readonly Legal5Mode[]
  onArchivedFilterChange?: (archived: Legal5Archived | null) => void
  onClientFilterChange: (clientId: string | null) => void
  onCreate?: () => void
  onGroupByChange?: (groupBy: Legal5GroupBy | null) => void
  onModeChange: (mode: Legal5Mode) => void
  onOwnerFilterChange: (ownerId: string | null) => void
  onPhaseFilterChange: (phaseIds: string[]) => void
  onPoleFilterChange?: (pole: Legal5Pole | null) => void
  onSavePreference?: () => void
  onSearchChange?: (search: string) => void
  onSituationFilterChange?: (situation: Legal5Situation | null) => void
  onSortChange?: (sort: Legal5Sort | null) => void
  onTagFilterChange: (tagIds: string[]) => void
  onVisibleColumnsChange: (columns: Legal5ColumnId[]) => void
  ownerFilter: string | null
  owners: readonly Legal5Person[]
  ownersLoading: boolean
  phaseFilter: readonly string[]
  phases: readonly Legal5Phase[]
  phasesLoading: boolean
  poleFilter: Legal5Pole | null
  search: string
  showLawsuitFilters: boolean
  situationFilter: Legal5Situation | null
  sort: Legal5Sort | null
  tagFilter: readonly string[]
  tags: readonly Legal5Option[]
  tagsLoading: boolean
  visibleColumns: ReadonlySet<Legal5ColumnId>
}

const unset = '__unset__'

const columnIcons = {
  clients: UsersIcon,
  deadline: CalendarDotsIcon,
  number: HashIcon,
  owner: UserIcon,
  phase: SignpostIcon,
  title: TextTIcon,
} as const satisfies Record<Legal5ColumnId, PhosphorIcon>

const pick = <TValue extends string>(
  values: readonly TValue[],
  value: string,
): TValue | null => values.find((item) => item === value) ?? null

export function Legal5Toolbar({
  archivedFilter,
  clientFilter,
  clients,
  clientsLoading,
  groupBy,
  labels,
  left,
  loading,
  mode,
  modes,
  onArchivedFilterChange,
  onClientFilterChange,
  onCreate,
  onGroupByChange,
  onModeChange,
  onOwnerFilterChange,
  onPhaseFilterChange,
  onPoleFilterChange,
  onSavePreference,
  onSearchChange,
  onSituationFilterChange,
  onSortChange,
  onTagFilterChange,
  onVisibleColumnsChange,
  ownerFilter,
  owners,
  ownersLoading,
  phaseFilter,
  phases,
  phasesLoading,
  poleFilter,
  search,
  showLawsuitFilters,
  situationFilter,
  sort,
  tagFilter,
  tags,
  tagsLoading,
  visibleColumns,
}: Readonly<Legal5ToolbarProps>) {
  const showSearch = Boolean(onSearchChange)
  const showDisplay = Boolean(onSortChange || onGroupByChange)
  const showColumns = mode === 'table'
  const showPhase = phases.length > 0 || phasesLoading
  const showOwner = owners.length > 0 || ownersLoading
  const showClient = clients.length > 0 || clientsLoading
  const showTags = tags.length > 0 || tagsLoading
  const showPole = Boolean(onPoleFilterChange) && showLawsuitFilters
  const showSituation = Boolean(onSituationFilterChange) && showLawsuitFilters
  const showArchived = Boolean(onArchivedFilterChange) && showLawsuitFilters
  const situationValue =
    situationFilter && situationFilter !== 'active' ? situationFilter : ''
  const archivedValue =
    archivedFilter && archivedFilter !== 'exclude' ? archivedFilter : ''
  const hasFilters =
    showPhase ||
    showOwner ||
    showClient ||
    showTags ||
    showPole ||
    showSituation ||
    showArchived

  const activeFilterCount =
    (showSearch && search.trim() ? 1 : 0) +
    (showPhase && phaseFilter.length > 0 ? 1 : 0) +
    (showOwner && ownerFilter ? 1 : 0) +
    (showClient && clientFilter ? 1 : 0) +
    (showTags && tagFilter.length > 0 ? 1 : 0) +
    (showPole && poleFilter ? 1 : 0) +
    (showSituation && situationValue ? 1 : 0) +
    (showArchived && archivedValue ? 1 : 0)

  return (
    <DataCollectionSettingsToolbar<Legal5Mode>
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
      modes={modes}
      onClearFilters={() => {
        if (showSearch && search) onSearchChange?.('')
        if (showPhase) onPhaseFilterChange([])
        if (showOwner) onOwnerFilterChange(null)
        if (showClient) onClientFilterChange(null)
        if (showTags) onTagFilterChange([])
        if (showPole) onPoleFilterChange?.(null)
        if (showSituation) onSituationFilterChange?.(null)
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
      {showDisplay ? (
        <ViewSettingsSection label={labels.display}>
          {onSortChange ? (
            <ViewSettingsSubmenu<Legal5Sort | typeof unset>
              icon={ArrowsDownUpIcon}
              label={labels.sort}
              onValueChange={(value) => onSortChange(pick(legal5Sorts, value))}
              options={[
                { label: labels.defaultSort, value: unset },
                ...legal5Sorts.map((item) => ({
                  label: labels.sorts[item],
                  value: item,
                })),
              ]}
              value={sort ?? unset}
            />
          ) : null}
          {onGroupByChange ? (
            <ViewSettingsSubmenu<Legal5GroupBy | typeof unset>
              icon={ListBulletsIcon}
              label={labels.group}
              onValueChange={(value) =>
                onGroupByChange(pick(legal5Groupings, value))
              }
              options={[
                { label: labels.noGrouping, value: unset },
                ...legal5Groupings.map((item) => ({
                  label: labels.groupings[item],
                  value: item,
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
          {showPhase ? (
            <LegalMultiFilterSubmenu
              allLabel={labels.allPhases}
              icon={SignpostIcon}
              label={labels.columns.phase}
              loading={phasesLoading}
              onValueChange={onPhaseFilterChange}
              options={phases}
              summary={labels.selectedCount}
              value={phaseFilter}
            />
          ) : null}
          {showOwner ? (
            <LegalSingleFilterSubmenu
              allLabel={labels.allOwners}
              icon={UserIcon}
              label={labels.columns.owner}
              loading={ownersLoading}
              onValueChange={onOwnerFilterChange}
              options={owners}
              value={ownerFilter}
            />
          ) : null}
          {showPole ? (
            <ViewSettingsSubmenu<Legal5Pole | typeof unset>
              icon={ScalesIcon}
              label={labels.pole}
              onValueChange={(value) =>
                onPoleFilterChange?.(pick(legal5Poles, value))
              }
              options={[
                { label: labels.allPoles, value: unset },
                ...legal5Poles.map((item) => ({
                  label: labels.poles[item],
                  value: item,
                })),
              ]}
              value={poleFilter ?? unset}
            />
          ) : null}
          {showClient ? (
            <LegalSingleFilterSubmenu
              allLabel={labels.allClients}
              icon={UsersIcon}
              label={labels.client}
              loading={clientsLoading}
              onValueChange={onClientFilterChange}
              options={clients}
              value={clientFilter}
            />
          ) : null}
          {showSituation ? (
            <ViewSettingsSubmenu<Legal5Situation>
              icon={ArchiveIcon}
              label={labels.situation}
              onValueChange={(value) =>
                onSituationFilterChange?.(pick(legal5SituationChoices, value))
              }
              options={legal5SituationOptions.map((item) => ({
                label: labels.situations[item],
                value: item,
              }))}
              value={situationFilter ?? 'active'}
            />
          ) : null}
          {showArchived ? (
            <ViewSettingsSubmenu<Legal5Archived>
              icon={BoxArrowUpIcon}
              label={labels.archivedFilter}
              onValueChange={(value) =>
                onArchivedFilterChange?.(pick(legal5ArchivedChoices, value))
              }
              options={legal5ArchivedOptions.map((item) => ({
                label: labels.archivedOptions[item],
                value: item,
              }))}
              value={archivedFilter ?? 'exclude'}
            />
          ) : null}
          {showTags ? (
            <LegalMultiFilterSubmenu
              allLabel={labels.allTags}
              icon={TagIcon}
              label={labels.tags}
              loading={tagsLoading}
              onValueChange={onTagFilterChange}
              options={tags}
              summary={labels.selectedCount}
              value={tagFilter}
            />
          ) : null}
        </ViewSettingsSection>
      ) : null}
      {hasFilters && showColumns ? <MenuSeparator /> : null}
      {showColumns ? (
        <ViewSettingsFieldSection
          fields={legal5ToggleableColumns.map((id) => ({
            icon: columnIcons[id],
            id,
            label: labels.columns[id],
            visible: visibleColumns.has(id),
          }))}
          label={labels.visibleColumns}
          onVisibleChange={(id, visible) =>
            onVisibleColumnsChange(
              legal5ColumnIds.filter((column) =>
                column === id ? visible : visibleColumns.has(column),
              ),
            )
          }
        />
      ) : null}
    </DataCollectionSettingsToolbar>
  )
}
