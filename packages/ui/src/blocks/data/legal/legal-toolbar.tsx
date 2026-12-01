import {
  ArchiveIcon,
  ArrowsDownUpIcon,
  BoxArrowUpIcon,
  CaretDownIcon,
  FunnelIcon,
  ListBulletsIcon,
  type Icon as PhosphorIcon,
  ScalesIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/ui/menu'
import {
  ViewSettingsFieldSection,
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/ui/patterns/view-settings/components'
import { ToolbarButton } from '@tc96/ui/toolbar'
import type { ReactNode } from 'react'
import { DataCollectionSettingsToolbar } from '../shared/collection/data-collection-settings-toolbar'
import { DataCollectionToolbarButton } from '../shared/collection/data-collection-toolbar'
import type { LegalCreateAction, LegalStageOption } from './contexts/definition'
import {
  LegalMultiFilterSubmenu,
  LegalSingleFilterSubmenu,
} from './legal-filter-submenu'
import {
  legalArchivedChoices,
  legalArchivedOptions,
  legalPoles,
  legalSituationChoices,
  legalSituationOptions,
  pickLegal,
} from './legal-options'
import type {
  LegalArchived,
  LegalFilter,
  LegalGroupBy,
  LegalLabels,
  LegalMode,
  LegalOption,
  LegalPerson,
  LegalPole,
  LegalSituation,
} from './types'

export interface LegalToolbarColumn {
  icon: PhosphorIcon
  id: string
  label: string
}

export interface LegalToolbarProps {
  archivedFilter: LegalArchived | null
  clientFilter: string | null
  clients: readonly LegalOption[]
  clientsLoading: boolean
  columns: readonly LegalToolbarColumn[]
  create: LegalCreateAction
  filters: readonly LegalFilter[]
  groupBy: LegalGroupBy | null
  groupings: readonly { id: LegalGroupBy; label: string }[]
  labels: LegalLabels
  left: ReactNode
  loading: boolean
  mode: LegalMode
  modes: readonly LegalMode[]
  onArchivedFilterChange?: (archived: LegalArchived | null) => void
  onClientFilterChange: (clientId: string | null) => void
  onCreate?: (kind: string | null) => void
  onGroupByChange?: (groupBy: LegalGroupBy | null) => void
  onModeChange: (mode: LegalMode) => void
  onOwnerFilterChange: (ownerId: string | null) => void
  onPoleFilterChange?: (pole: LegalPole | null) => void
  onSavePreference?: () => void
  onSituationFilterChange?: (situation: LegalSituation | null) => void
  onSortChange?: (sort: string | null) => void
  onStageFilterChange: (stageIds: string[]) => void
  onTagFilterChange: (tagIds: string[]) => void
  onVisibleColumnsChange: (columnIds: string[]) => void
  ownerFilter: string | null
  owners: readonly LegalPerson[]
  ownersLoading: boolean
  poleFilter: LegalPole | null
  situationFilter: LegalSituation | null
  sort: string | null
  sorts: readonly { id: string; label: string }[]
  stageFilter: readonly string[]
  stageIcon: PhosphorIcon
  stageLabel: string | null
  stages: readonly LegalStageOption[]
  stagesLoading: boolean
  tagFilter: readonly string[]
  tags: readonly LegalOption[]
  tagsLoading: boolean
  title: string
  toolbarLabel: string
  visibleColumns: ReadonlySet<string>
}

const unset = '__unset__'

function LegalCreateButton({
  create,
  onCreate,
}: Readonly<{
  create: LegalCreateAction
  onCreate: (kind: string | null) => void
}>) {
  if (!create.options?.length)
    return (
      <DataCollectionToolbarButton
        onClick={() => onCreate(create.kind ?? null)}
        variant="default"
      >
        {create.label}
      </DataCollectionToolbarButton>
    )
  return (
    <Menu>
      <MenuTrigger
        aria-label={create.accessibleName}
        render={<ToolbarButton render={<Button type="button" />} />}
      >
        {create.label}
        <CaretDownIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        {create.options.map((option) => (
          <MenuItem key={option.id} onClick={() => onCreate(option.id)}>
            <span className="grid gap-0.5">
              <span>{option.label}</span>
              {option.description ? (
                <span className="text-muted-foreground text-xs">
                  {option.description}
                </span>
              ) : null}
            </span>
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}

export function LegalToolbar({
  archivedFilter,
  clientFilter,
  clients,
  clientsLoading,
  columns,
  create,
  filters,
  groupBy,
  groupings,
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
  onPoleFilterChange,
  onSavePreference,
  onSituationFilterChange,
  onSortChange,
  onStageFilterChange,
  onTagFilterChange,
  onVisibleColumnsChange,
  ownerFilter,
  owners,
  ownersLoading,
  poleFilter,
  situationFilter,
  sort,
  sorts,
  stageFilter,
  stageIcon,
  stageLabel,
  stages,
  stagesLoading,
  tagFilter,
  tags,
  tagsLoading,
  title,
  toolbarLabel,
  visibleColumns,
}: Readonly<LegalToolbarProps>) {
  const kanban = mode === 'kanban'
  const showSort = Boolean(onSortChange) && sorts.length > 0
  const showGroup = Boolean(onGroupByChange) && groupings.length > 0
  const showDisplay = showSort || showGroup
  const showStage = Boolean(stageLabel) && (stages.length > 0 || stagesLoading)
  const showOwner = owners.length > 0 || ownersLoading
  const showClient = clients.length > 0 || clientsLoading
  const showTags = tags.length > 0 || tagsLoading
  const showPole = Boolean(onPoleFilterChange)
  const showSituation = Boolean(onSituationFilterChange)
  const showArchived = Boolean(onArchivedFilterChange)
  const shownFilters = filters.filter(
    (filter) => filter.options.length > 0 || filter.loading,
  )
  const situationValue =
    situationFilter && situationFilter !== 'active' ? situationFilter : ''
  const archivedValue =
    archivedFilter && archivedFilter !== 'exclude' ? archivedFilter : ''
  const hasFilters =
    showStage ||
    showOwner ||
    showClient ||
    showTags ||
    showPole ||
    showSituation ||
    showArchived ||
    shownFilters.length > 0
  const showColumns = columns.length > 0

  const activeFilterCount =
    (showStage && stageFilter.length > 0 ? 1 : 0) +
    (showOwner && ownerFilter ? 1 : 0) +
    (showClient && clientFilter ? 1 : 0) +
    (showTags && tagFilter.length > 0 ? 1 : 0) +
    (showPole && poleFilter ? 1 : 0) +
    (showSituation && situationValue ? 1 : 0) +
    (showArchived && archivedValue ? 1 : 0) +
    shownFilters.filter((filter) => filter.value !== null).length

  const groupValue = kanban ? (groupBy ?? groupings[0]?.id) : groupBy

  return (
    <DataCollectionSettingsToolbar<LegalMode>
      actions={
        onCreate ? (
          <LegalCreateButton create={create} onCreate={onCreate} />
        ) : null
      }
      activeFilterCount={activeFilterCount}
      labels={{ ...labels, title, toolbar: toolbarLabel }}
      left={left}
      loading={loading}
      mode={mode}
      modeLabels={labels.modes}
      modes={modes}
      onClearFilters={() => {
        if (showStage) onStageFilterChange([])
        if (showOwner) onOwnerFilterChange(null)
        if (showClient) onClientFilterChange(null)
        if (showTags) onTagFilterChange([])
        if (showPole) onPoleFilterChange?.(null)
        if (showSituation) onSituationFilterChange?.(null)
        if (showArchived) onArchivedFilterChange?.(null)
        for (const filter of shownFilters) filter.onValueChange(null)
      }}
      onModeChange={onModeChange}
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
                  pickLegal(
                    groupings.map((item) => item.id),
                    value,
                  ),
                )
              }
              options={[
                ...(kanban ? [] : [{ label: labels.noGrouping, value: unset }]),
                ...groupings.map((item) => ({
                  label: item.label,
                  value: item.id,
                })),
              ]}
              value={groupValue ?? unset}
            />
          ) : null}
        </ViewSettingsSection>
      ) : null}
      {showDisplay && (hasFilters || showColumns) ? <MenuSeparator /> : null}
      {hasFilters ? (
        <ViewSettingsSection label={labels.filters}>
          {showStage && stageLabel ? (
            <LegalMultiFilterSubmenu
              allLabel={labels.allStages}
              icon={stageIcon}
              label={stageLabel}
              loading={stagesLoading}
              onValueChange={onStageFilterChange}
              options={stages}
              summary={labels.selectedCount}
              value={stageFilter}
            />
          ) : null}
          {showOwner ? (
            <LegalSingleFilterSubmenu
              allLabel={labels.allOwners}
              icon={propertyIcons.person}
              label={labels.owner}
              loading={ownersLoading}
              onValueChange={onOwnerFilterChange}
              options={owners}
              value={ownerFilter}
            />
          ) : null}
          {showPole ? (
            <LegalSingleFilterSubmenu
              allLabel={labels.allPoles}
              icon={ScalesIcon}
              label={labels.pole}
              onValueChange={(value) =>
                onPoleFilterChange?.(pickLegal(legalPoles, value))
              }
              options={legalPoles.map((id) => ({
                id,
                label: labels.poles[id],
              }))}
              value={poleFilter}
            />
          ) : null}
          {showClient ? (
            <LegalSingleFilterSubmenu
              allLabel={labels.allClients}
              icon={propertyIcons.client}
              label={labels.client}
              loading={clientsLoading}
              onValueChange={onClientFilterChange}
              options={clients}
              value={clientFilter}
            />
          ) : null}
          {showSituation ? (
            <ViewSettingsSubmenu<LegalSituation>
              icon={ArchiveIcon}
              label={labels.situation}
              onValueChange={(value) =>
                onSituationFilterChange?.(
                  pickLegal(legalSituationChoices, value),
                )
              }
              options={legalSituationOptions.map((item) => ({
                label: labels.situations[item],
                value: item,
              }))}
              value={situationFilter ?? 'active'}
            />
          ) : null}
          {showArchived ? (
            <ViewSettingsSubmenu<LegalArchived>
              icon={BoxArrowUpIcon}
              label={labels.archivedFilter}
              onValueChange={(value) =>
                onArchivedFilterChange?.(pickLegal(legalArchivedChoices, value))
              }
              options={legalArchivedOptions.map((item) => ({
                label: labels.archivedOptions[item],
                value: item,
              }))}
              value={archivedFilter ?? 'exclude'}
            />
          ) : null}
          {showTags ? (
            <LegalMultiFilterSubmenu
              allLabel={labels.allTags}
              icon={propertyIcons.tags}
              label={labels.tags}
              loading={tagsLoading}
              onValueChange={onTagFilterChange}
              options={tags}
              summary={labels.selectedCount}
              value={tagFilter}
            />
          ) : null}
          {shownFilters.map((filter) => (
            <LegalSingleFilterSubmenu
              allLabel={filter.allLabel ?? labels.allValues}
              icon={filter.icon ?? FunnelIcon}
              key={filter.id}
              label={filter.label}
              loading={filter.loading}
              onValueChange={filter.onValueChange}
              options={filter.options}
              value={filter.value}
            />
          ))}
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
          label={kanban ? labels.visibleProperties : labels.visibleColumns}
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
