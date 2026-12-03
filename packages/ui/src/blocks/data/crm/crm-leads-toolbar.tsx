import {
  ArchiveIcon,
  CalendarDotsIcon,
  CalendarPlusIcon,
  CircleIcon,
  ClockCounterClockwiseIcon,
  CurrencyCircleDollarIcon,
  FunnelSimpleIcon,
  MegaphoneIcon,
  type Icon as PhosphorIcon,
  SortAscendingIcon,
  StackIcon,
  TagIcon,
  UserCircleIcon,
  UserIcon,
} from '@phosphor-icons/react'
import { Badge } from '@tc96/ui/badge'
import { Button } from '@tc96/ui/button'
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/ui/menu'
import { Action } from '@tc96/ui/patterns/collection/shared/components/collection-action'
import { FilterCheckboxSubmenu } from '@tc96/ui/patterns/collection/shared/components/collection-filter-submenu'
import { CollectionToolbar } from '@tc96/ui/patterns/toolbar/components/collection-toolbar'
import {
  type ViewSettingsOption,
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/ui/patterns/view-settings/components'
import { ToolbarButton } from '@tc96/ui/toolbar'
import type { ReactNode } from 'react'
import { dataCollectionModeIcons } from '../shared/collection/data-collection-toolbar'
import {
  crmLeadsArchivedChoices,
  crmLeadsGroupings,
  crmLeadsModes,
  crmLeadsOrigins,
  crmLeadsSorts,
} from './crm-leads-options'
import type {
  CrmLeadsArchived,
  CrmLeadsGroupBy,
  CrmLeadsLabels,
  CrmLeadsMode,
  CrmLeadsOption,
  CrmLeadsOrigin,
  CrmLeadsPerson,
  CrmLeadsSort,
  CrmLeadsStage,
} from './types'

export interface CrmLeadsToolbarProps {
  /** Whether archived records show: `null` or `exclude` hides them. */
  archivedFilter: CrmLeadsArchived | null
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy: CrmLeadsGroupBy
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: CrmLeadsLabels
  /** Shows the loading state. */
  loading: boolean
  /** The active layout. The block keeps it locally when absent. */
  mode: CrmLeadsMode
  /** Called with the new archived filter when the user changes it. */
  onArchivedFilterChange?: (archived: CrmLeadsArchived | null) => void
  /** Called when the user clicks the primary create action; the action shows only when set. */
  onCreate?: () => void
  /** Called with the new grouping when the user changes it. */
  onGroupByChange: (groupBy: CrmLeadsGroupBy) => void
  /** Called with the new layout when the user changes it. */
  onModeChange: (mode: CrmLeadsMode) => void
  /** Called with the new origin filter when the user changes it. */
  onOriginFilterChange?: (origin: CrmLeadsOrigin | null) => void
  /** Called with the new owner id, or `null`, when the user changes the owner filter. */
  onOwnerFilterChange?: (ownerId: string | null) => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: CrmLeadsSort) => void
  /** Called with the new stage filter when the user changes it. */
  onStageFilterChange?: (stageId: string | null) => void
  /** Called with the new tag filter when the user changes it. */
  onTagFilterChange?: (tagIds: string[]) => void
  /** The active origin filter. */
  originFilter: CrmLeadsOrigin | null
  /** Id of the owner the list is filtered by; `null` means every owner. */
  ownerFilter: string | null
  /** Owner catalog for the Responsável filter and the owner cells. */
  owners: readonly CrmLeadsPerson[]
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort: CrmLeadsSort
  /** Stages the list is filtered by; empty means every stage. */
  stageFilter: string | null
  /** Stage catalog: one board column per active stage. */
  stages: readonly CrmLeadsStage[]
  /** Ids of the tags the list is filtered by; empty means no filter. */
  tagFilter: readonly string[]
  /** Tag catalog for the Tags column and the tag filter. */
  tags: readonly CrmLeadsOption[]
  /** Props of the view switcher; the switcher renders only when set. */
  viewSwitcher: ReactNode
}

const sortIcons = {
  created: CalendarPlusIcon,
  'next-action': CalendarDotsIcon,
  updated: ClockCounterClockwiseIcon,
  value: CurrencyCircleDollarIcon,
} as const satisfies Record<CrmLeadsSort, PhosphorIcon>

const groupIcons = {
  origin: MegaphoneIcon,
  owner: UserIcon,
  stage: CircleIcon,
} as const satisfies Record<CrmLeadsGroupBy, PhosphorIcon>

const iconOption = <TValue extends string>(
  value: TValue,
  label: string,
  Icon: PhosphorIcon,
): ViewSettingsOption<TValue> => ({
  icon: <Icon aria-hidden="true" />,
  label,
  value,
})

interface CrmLeadsMenuProps {
  children: ReactNode
  icon: PhosphorIcon
  label: string
  trailing?: ReactNode
}

function CrmLeadsMenu({
  children,
  icon: Icon,
  label,
  trailing,
}: Readonly<CrmLeadsMenuProps>) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <ToolbarButton
            render={
              <Button
                aria-label={label}
                size={trailing ? 'default' : 'icon'}
                type="button"
                variant="ghost"
              />
            }
          />
        }
      >
        <Icon aria-hidden="true" />
        {trailing}
      </MenuTrigger>
      <MenuPopup align="end">{children}</MenuPopup>
    </Menu>
  )
}

interface CrmLeadsRadioMenuProps<TValue extends string> {
  icon: PhosphorIcon
  label: string
  onValueChange: (value: TValue) => void
  options: readonly ViewSettingsOption<TValue>[]
  section: string
  value: TValue
}

function CrmLeadsRadioMenu<TValue extends string>({
  icon,
  label,
  onValueChange,
  options,
  section,
  value,
}: Readonly<CrmLeadsRadioMenuProps<TValue>>) {
  return (
    <CrmLeadsMenu icon={icon} label={label}>
      <ViewSettingsSection label={section}>
        <MenuRadioGroup
          onValueChange={(next: TValue) => onValueChange(next)}
          value={value}
        >
          {options.map((option) => (
            <MenuRadioItem closeOnClick key={option.value} value={option.value}>
              {option.icon}
              {option.label}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </ViewSettingsSection>
    </CrmLeadsMenu>
  )
}

/** Toolbar of `CrmLeads`: composes the collection toolbar, the view settings menu and the primary action. Reports every change through its callbacks; it never filters or fetches. */
export function CrmLeadsToolbar({
  archivedFilter,
  groupBy,
  labels,
  loading,
  mode,
  onArchivedFilterChange,
  onCreate,
  onGroupByChange,
  onModeChange,
  onOriginFilterChange,
  onOwnerFilterChange,
  onSortChange,
  onStageFilterChange,
  onTagFilterChange,
  originFilter,
  ownerFilter,
  owners,
  sort,
  stageFilter,
  stages,
  tagFilter,
  tags,
  viewSwitcher,
}: Readonly<CrmLeadsToolbarProps>) {
  const isBoard = mode === 'kanban'
  const showStage = Boolean(onStageFilterChange) && stages.length > 0
  const showOwner = Boolean(onOwnerFilterChange) && owners.length > 0
  const showOrigin = Boolean(onOriginFilterChange)
  const showTags = Boolean(onTagFilterChange) && tags.length > 0
  const showArchived = Boolean(onArchivedFilterChange) && !isBoard
  const archivedActive = Boolean(archivedFilter && archivedFilter !== 'exclude')
  const hasFilters =
    showStage || showOwner || showOrigin || showTags || showArchived
  const activeFilterCount =
    (showStage && stageFilter ? 1 : 0) +
    (showOwner && ownerFilter ? 1 : 0) +
    (showOrigin && originFilter ? 1 : 0) +
    (showTags && tagFilter.length > 0 ? 1 : 0) +
    (showArchived && archivedActive ? 1 : 0)

  return (
    <CollectionToolbar
      aria-label={labels.toolbar}
      className="min-h-14 flex-wrap gap-y-3"
      left={viewSwitcher}
      right={
        loading ? undefined : (
          <>
            {hasFilters ? (
              <CrmLeadsMenu
                icon={FunnelSimpleIcon}
                label={
                  activeFilterCount > 0
                    ? labels.activeFilters(activeFilterCount)
                    : labels.filter
                }
                trailing={
                  activeFilterCount > 0 ? (
                    <Badge aria-hidden="true">{activeFilterCount}</Badge>
                  ) : undefined
                }
              >
                <ViewSettingsSection label={labels.filterProperties}>
                  {showStage ? (
                    <ViewSettingsSubmenu
                      icon={CircleIcon}
                      label={labels.filterBy.stage}
                      onValueChange={(value) => onStageFilterChange?.(value)}
                      options={stages.map((stage) => ({
                        label: stage.label,
                        value: stage.id,
                      }))}
                      value={stageFilter ?? undefined}
                    />
                  ) : null}
                  {showOwner ? (
                    <ViewSettingsSubmenu
                      icon={UserIcon}
                      label={labels.filterBy.owner}
                      onValueChange={(value) => onOwnerFilterChange?.(value)}
                      options={owners.map((owner) =>
                        iconOption(owner.id, owner.label, UserCircleIcon),
                      )}
                      value={ownerFilter ?? undefined}
                    />
                  ) : null}
                  {showOrigin ? (
                    <ViewSettingsSubmenu<CrmLeadsOrigin>
                      icon={MegaphoneIcon}
                      label={labels.filterBy.origin}
                      onValueChange={(value) => onOriginFilterChange?.(value)}
                      options={crmLeadsOrigins.map((origin) => ({
                        label: labels.origins[origin],
                        value: origin,
                      }))}
                      value={originFilter ?? undefined}
                    />
                  ) : null}
                  {showTags ? (
                    <FilterCheckboxSubmenu
                      clearLabel={labels.allTags}
                      icon={TagIcon}
                      label={labels.filterBy.tags}
                      onValueChange={(value) => onTagFilterChange?.(value)}
                      options={tags.map((tag) => [tag.id, tag.label] as const)}
                      value={tagFilter}
                    />
                  ) : null}
                  {showArchived ? (
                    <ViewSettingsSubmenu<CrmLeadsArchived>
                      icon={ArchiveIcon}
                      label={labels.filterBy.archived}
                      onValueChange={(value) =>
                        onArchivedFilterChange?.(
                          value === 'exclude' ? null : value,
                        )
                      }
                      options={crmLeadsArchivedChoices.map((choice) => ({
                        label: labels.archivedOptions[choice],
                        value: choice,
                      }))}
                      value={archivedFilter ?? 'exclude'}
                    />
                  ) : null}
                </ViewSettingsSection>
                <MenuSeparator />
                <MenuItem
                  disabled={activeFilterCount === 0}
                  onClick={() => {
                    if (showStage) onStageFilterChange?.(null)
                    if (showOwner) onOwnerFilterChange?.(null)
                    if (showOrigin) onOriginFilterChange?.(null)
                    if (showTags) onTagFilterChange?.([])
                    if (showArchived) onArchivedFilterChange?.(null)
                  }}
                >
                  {labels.clearFilters}
                </MenuItem>
              </CrmLeadsMenu>
            ) : null}
            <CrmLeadsRadioMenu<CrmLeadsMode>
              icon={dataCollectionModeIcons[mode]}
              label={labels.layout}
              onValueChange={onModeChange}
              options={crmLeadsModes.map((item) =>
                iconOption(
                  item,
                  labels.modes[item],
                  dataCollectionModeIcons[item],
                ),
              )}
              section={labels.layoutBy}
              value={mode}
            />
            {!isBoard && onSortChange ? (
              <CrmLeadsRadioMenu<CrmLeadsSort>
                icon={SortAscendingIcon}
                label={labels.sort}
                onValueChange={onSortChange}
                options={crmLeadsSorts.map((item) =>
                  iconOption(item, labels.sorts[item], sortIcons[item]),
                )}
                section={labels.sortBy}
                value={sort}
              />
            ) : null}
            {isBoard ? (
              <CrmLeadsRadioMenu<CrmLeadsGroupBy>
                icon={StackIcon}
                label={labels.group}
                onValueChange={onGroupByChange}
                options={crmLeadsGroupings.map((item) =>
                  iconOption(item, labels.groupings[item], groupIcons[item]),
                )}
                section={labels.groupBy}
                value={groupBy}
              />
            ) : null}
            {onCreate ? (
              <Action label={labels.create} onClick={onCreate} />
            ) : null}
          </>
        )
      }
    />
  )
}
