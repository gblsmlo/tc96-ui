import {
  ArchiveIcon,
  ArrowsDownUpIcon,
  BoxArrowUpIcon,
  CaretDownIcon,
  ListBulletsIcon,
  type Icon as PhosphorIcon,
  ScalesIcon,
  SignpostIcon,
  TagIcon,
  UserIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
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
import { DataCollectionSettingsToolbar } from '../../shared/collection/data-collection-settings-toolbar'
import { DataCollectionToolbarButton } from '../../shared/collection/data-collection-toolbar'
import { LegalMultiFilterSubmenu, LegalSingleFilterSubmenu } from '../shared'
import type {
  Legal1CreateAction,
  Legal1StageOption,
} from './contexts/definition'
import {
  legal1ArchivedChoices,
  legal1ArchivedOptions,
  legal1Poles,
  legal1SituationChoices,
  legal1SituationOptions,
  pickLegal1,
} from './legal-1-options'
import type {
  Legal1Archived,
  Legal1GroupBy,
  Legal1Labels,
  Legal1Mode,
  Legal1Option,
  Legal1Person,
  Legal1Pole,
  Legal1Situation,
} from './types'

export interface Legal1ToolbarColumn {
  icon: PhosphorIcon
  id: string
  label: string
}

export interface Legal1ToolbarProps {
  archivedFilter: Legal1Archived | null
  clientFilter: string | null
  clients: readonly Legal1Option[]
  clientsLoading: boolean
  columns: readonly Legal1ToolbarColumn[]
  create: Legal1CreateAction
  groupBy: Legal1GroupBy | null
  groupings: readonly { id: Legal1GroupBy; label: string }[]
  labels: Legal1Labels
  left: ReactNode
  loading: boolean
  mode: Legal1Mode
  modes: readonly Legal1Mode[]
  onArchivedFilterChange?: (archived: Legal1Archived | null) => void
  onClientFilterChange: (clientId: string | null) => void
  onCreate?: (kind: string | null) => void
  onGroupByChange?: (groupBy: Legal1GroupBy | null) => void
  onModeChange: (mode: Legal1Mode) => void
  onOwnerFilterChange: (ownerId: string | null) => void
  onPoleFilterChange?: (pole: Legal1Pole | null) => void
  onSavePreference?: () => void
  onSituationFilterChange?: (situation: Legal1Situation | null) => void
  onSortChange?: (sort: string | null) => void
  onStageFilterChange: (stageIds: string[]) => void
  onTagFilterChange: (tagIds: string[]) => void
  onVisibleColumnsChange: (columnIds: string[]) => void
  ownerFilter: string | null
  owners: readonly Legal1Person[]
  ownersLoading: boolean
  poleFilter: Legal1Pole | null
  situationFilter: Legal1Situation | null
  sort: string | null
  sorts: readonly { id: string; label: string }[]
  stageFilter: readonly string[]
  stageLabel: string | null
  stages: readonly Legal1StageOption[]
  stagesLoading: boolean
  tagFilter: readonly string[]
  tags: readonly Legal1Option[]
  tagsLoading: boolean
  title: string
  toolbarLabel: string
  visibleColumns: ReadonlySet<string>
}

const unset = '__unset__'

function Legal1CreateButton({
  create,
  onCreate,
}: Readonly<{
  create: Legal1CreateAction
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

export function Legal1Toolbar({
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
  stageLabel,
  stages,
  stagesLoading,
  tagFilter,
  tags,
  tagsLoading,
  title,
  toolbarLabel,
  visibleColumns,
}: Readonly<Legal1ToolbarProps>) {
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
    <DataCollectionSettingsToolbar<Legal1Mode>
      actions={
        onCreate ? (
          <Legal1CreateButton create={create} onCreate={onCreate} />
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
                  pickLegal1(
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
              icon={SignpostIcon}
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
              icon={UserIcon}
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
                onPoleFilterChange?.(pickLegal1(legal1Poles, value))
              }
              options={legal1Poles.map((id) => ({
                id,
                label: labels.poles[id],
              }))}
              value={poleFilter}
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
            <ViewSettingsSubmenu<Legal1Situation>
              icon={ArchiveIcon}
              label={labels.situation}
              onValueChange={(value) =>
                onSituationFilterChange?.(
                  pickLegal1(legal1SituationChoices, value),
                )
              }
              options={legal1SituationOptions.map((item) => ({
                label: labels.situations[item],
                value: item,
              }))}
              value={situationFilter ?? 'active'}
            />
          ) : null}
          {showArchived ? (
            <ViewSettingsSubmenu<Legal1Archived>
              icon={BoxArrowUpIcon}
              label={labels.archivedFilter}
              onValueChange={(value) =>
                onArchivedFilterChange?.(
                  pickLegal1(legal1ArchivedChoices, value),
                )
              }
              options={legal1ArchivedOptions.map((item) => ({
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
