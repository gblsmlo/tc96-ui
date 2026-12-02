import {
  ArchiveIcon,
  ArrowsDownUpIcon,
  BoxArrowUpIcon,
  CaretDownIcon,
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
  /** Whether archived records show: `null` or `exclude` hides them. */
  archivedFilter: LegalArchived | null
  /** Id of the client the list is filtered by; `null` means every client. */
  clientFilter: string | null
  /** Client catalog for the Cliente filter and the client cells. */
  clients: readonly LegalOption[]
  /** Shows skeleton rows in the client catalog while it loads. */
  clientsLoading: boolean
  /** Column ids in display order. */
  columns: readonly LegalToolbarColumn[]
  /** Label of the primary create action. */
  create: LegalCreateAction
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy: LegalGroupBy | null
  /** Groupings the settings menu offers. */
  groupings: readonly { id: LegalGroupBy; label: string }[]
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: LegalLabels
  /** Content of the left toolbar slot. */
  left: ReactNode
  /** Shows the loading state. */
  loading: boolean
  /** The active layout. The block keeps it locally when absent. */
  mode: LegalMode
  /** Layouts the block offers. */
  modes: readonly LegalMode[]
  /** Called with the new archived filter when the user changes it. */
  onArchivedFilterChange?: (archived: LegalArchived | null) => void
  /** Called with the new client filter when the user changes it. */
  onClientFilterChange: (clientId: string | null) => void
  /** Called when the user clicks the primary create action; the action shows only when set. */
  onCreate?: (kind: string | null) => void
  /** Called with the new grouping when the user changes it. */
  onGroupByChange?: (groupBy: LegalGroupBy | null) => void
  /** Called with the new layout when the user changes it. */
  onModeChange: (mode: LegalMode) => void
  /** Called with the new owner id, or `null`, when the user changes the owner filter. */
  onOwnerFilterChange: (ownerId: string | null) => void
  /** Called with the new pole filter when the user changes it. */
  onPoleFilterChange?: (pole: LegalPole | null) => void
  /** Called with the current settings when the user saves the preference; the action shows only when set. */
  onSavePreference?: () => void
  /** Called with the new situation filter when the user changes it. */
  onSituationFilterChange?: (situation: LegalSituation | null) => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: string | null) => void
  /** Called with the new stage filter when the user changes it. */
  onStageFilterChange: (stageIds: string[]) => void
  /** Called with the new tag filter when the user changes it. */
  onTagFilterChange: (tagIds: string[]) => void
  /** Called with the new visible column ids when the user changes them. */
  onVisibleColumnsChange: (columnIds: string[]) => void
  /** Id of the owner the list is filtered by; `null` means every owner. */
  ownerFilter: string | null
  /** Owner catalog for the Responsável filter and the owner cells. */
  owners: readonly LegalPerson[]
  /** Shows skeleton rows in the owner catalog while it loads. */
  ownersLoading: boolean
  /** The active pole filter. */
  poleFilter: LegalPole | null
  /** The active situation filter. */
  situationFilter: LegalSituation | null
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort: string | null
  /** Sorts the settings menu offers. */
  sorts: readonly { id: string; label: string }[]
  /** Stages the list is filtered by; empty means every stage. */
  stageFilter: readonly string[]
  /** Icon of the stage. */
  stageIcon: PhosphorIcon
  /** Label of the stage. */
  stageLabel: string | null
  /** Stage catalog: one board column per active stage. */
  stages: readonly LegalStageOption[]
  /** Shows skeleton rows in the stage catalog while it loads. */
  stagesLoading: boolean
  /** Ids of the tags the list is filtered by; empty means no filter. */
  tagFilter: readonly string[]
  /** Tag catalog for the Tags column and the tag filter. */
  tags: readonly LegalOption[]
  /** Shows skeleton rows in the tag catalog while it loads. */
  tagsLoading: boolean
  /** Title of the element. */
  title: string
  /** Accessible name of the toolbar. */
  toolbarLabel: string
  /** Ids of the visible columns; the title column is always visible. */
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

/** Toolbar of `Legal`: composes the collection toolbar, the view settings menu and the primary action. Reports every change through its callbacks; it never filters or fetches. */
export function LegalToolbar({
  archivedFilter,
  clientFilter,
  clients,
  clientsLoading,
  columns,
  create,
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
    showArchived
  const showColumns = columns.length > 0

  const activeFilterCount =
    (showStage && stageFilter.length > 0 ? 1 : 0) +
    (showOwner && ownerFilter ? 1 : 0) +
    (showClient && clientFilter ? 1 : 0) +
    (showTags && tagFilter.length > 0 ? 1 : 0) +
    (showPole && poleFilter ? 1 : 0) +
    (showSituation && situationValue ? 1 : 0) +
    (showArchived && archivedValue ? 1 : 0)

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
