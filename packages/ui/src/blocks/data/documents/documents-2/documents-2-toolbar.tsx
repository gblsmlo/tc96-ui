import {
  ClockCounterClockwiseIcon,
  FunnelSimpleIcon,
  type Icon as PhosphorIcon,
  RowsIcon,
  ShapesIcon,
  SortAscendingIcon,
  StackIcon,
  TextTIcon,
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
import { CollectionToolbar } from '@tc96/ui/patterns/toolbar/components/collection-toolbar'
import {
  type ViewSettingsOption,
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/ui/patterns/view-settings/components'
import { ToolbarButton } from '@tc96/ui/toolbar'
import type { ReactNode } from 'react'
import { dataCollectionModeIcons } from '../../shared/collection/data-collection-toolbar'
import {
  Documents2CreateMenu,
  type Documents2CreateMenuProps,
  hasDocuments2Create,
} from './documents-2-create-menu'
import {
  documents2GroupBys,
  documents2Modes,
  documents2NoGroup,
  documents2Sorts,
  documents2TypeIcons,
  documents2Types,
} from './documents-2-options'
import type {
  Documents2GroupBy,
  Documents2Labels,
  Documents2Mode,
  Documents2Person,
  Documents2Sort,
  Documents2Type,
} from './types'

export interface Documents2ToolbarProps
  extends Omit<Documents2CreateMenuProps, 'labels'> {
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy: Documents2GroupBy | null
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: Documents2Labels
  /** Shows the loading state. */
  loading: boolean
  /** The active layout. The block keeps it locally when absent. */
  mode: Documents2Mode
  /** Called with the new grouping when the user changes it. */
  onGroupByChange: (groupBy: Documents2GroupBy | null) => void
  /** Called with the new layout when the user changes it. */
  onModeChange: (mode: Documents2Mode) => void
  /** Called with the new owner id, or `null`, when the user changes the owner filter. */
  onOwnerFilterChange?: (ownerId: string | null) => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: Documents2Sort) => void
  /** Called with the new type filter when the user changes it. */
  onTypeFilterChange?: (type: Documents2Type | null) => void
  /** Id of the owner the list is filtered by; `null` means every owner. */
  ownerFilter: string | null
  /** People catalog for the owner, creator and avatar cells. */
  people: readonly Documents2Person[]
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort: Documents2Sort
  /** The active type filter. */
  typeFilter: Documents2Type | null
  /** Props of the view switcher; the switcher renders only when set. */
  viewSwitcher: ReactNode
}

type Documents2GroupOption = Documents2GroupBy | typeof documents2NoGroup

const groupOptions: readonly Documents2GroupOption[] = [
  documents2NoGroup,
  ...documents2GroupBys,
]

const sortIcons = {
  name: TextTIcon,
  owner: UserIcon,
  type: ShapesIcon,
  updated: ClockCounterClockwiseIcon,
} as const satisfies Record<Documents2Sort, PhosphorIcon>

const groupIcons = {
  none: RowsIcon,
  owner: UserIcon,
  type: ShapesIcon,
} as const satisfies Record<Documents2GroupOption, PhosphorIcon>

const pick = <TValue extends string>(
  values: readonly TValue[],
  value: string,
): TValue | null => values.find((item) => item === value) ?? null

const iconOption = <TValue extends string>(
  value: TValue,
  label: string,
  Icon: PhosphorIcon,
): ViewSettingsOption<TValue> => ({
  icon: <Icon aria-hidden="true" />,
  label,
  value,
})

interface Documents2MenuProps {
  children: ReactNode
  icon: PhosphorIcon
  label: string
  trailing?: ReactNode
}

function Documents2Menu({
  children,
  icon: Icon,
  label,
  trailing,
}: Readonly<Documents2MenuProps>) {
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

interface Documents2RadioMenuProps<TValue extends string> {
  icon: PhosphorIcon
  label: string
  onValueChange: (value: TValue) => void
  options: readonly ViewSettingsOption<TValue>[]
  section: string
  value: TValue
}

function Documents2RadioMenu<TValue extends string>({
  icon,
  label,
  onValueChange,
  options,
  section,
  value,
}: Readonly<Documents2RadioMenuProps<TValue>>) {
  return (
    <Documents2Menu icon={icon} label={label}>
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
    </Documents2Menu>
  )
}

/** Toolbar of `Documents2`: composes the collection toolbar, the view settings menu and the primary action. Reports every change through its callbacks; it never filters or fetches. */
export function Documents2Toolbar({
  accept,
  groupBy,
  labels,
  loading,
  mode,
  onCreateLink,
  onCreateNote,
  onGroupByChange,
  onModeChange,
  onOwnerFilterChange,
  onSortChange,
  onTypeFilterChange,
  onUpload,
  ownerFilter,
  people,
  sort,
  typeFilter,
  viewSwitcher,
}: Readonly<Documents2ToolbarProps>) {
  const showType = Boolean(onTypeFilterChange)
  const showOwner = Boolean(onOwnerFilterChange) && people.length > 0
  const hasFilters = showType || showOwner
  const activeFilterCount =
    (showType && typeFilter ? 1 : 0) + (showOwner && ownerFilter ? 1 : 0)

  return (
    <CollectionToolbar
      aria-label={labels.toolbar}
      className="min-h-14 flex-wrap gap-y-3"
      left={viewSwitcher}
      right={
        loading ? undefined : (
          <>
            {hasFilters ? (
              <Documents2Menu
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
                  {showType ? (
                    <ViewSettingsSubmenu<Documents2Type>
                      icon={ShapesIcon}
                      label={labels.filterBy.type}
                      onValueChange={(value) => onTypeFilterChange?.(value)}
                      options={documents2Types.map((type) =>
                        iconOption(
                          type,
                          labels.types[type],
                          documents2TypeIcons[type],
                        ),
                      )}
                      value={typeFilter ?? undefined}
                    />
                  ) : null}
                  {showOwner ? (
                    <ViewSettingsSubmenu
                      icon={UserIcon}
                      label={labels.filterBy.owner}
                      onValueChange={(value) => onOwnerFilterChange?.(value)}
                      options={people.map((person) =>
                        iconOption(person.id, person.label, UserCircleIcon),
                      )}
                      value={ownerFilter ?? undefined}
                    />
                  ) : null}
                </ViewSettingsSection>
                <MenuSeparator />
                <MenuItem
                  disabled={activeFilterCount === 0}
                  onClick={() => {
                    if (showType) onTypeFilterChange?.(null)
                    if (showOwner) onOwnerFilterChange?.(null)
                  }}
                >
                  {labels.clearFilters}
                </MenuItem>
              </Documents2Menu>
            ) : null}
            <Documents2RadioMenu<Documents2Mode>
              icon={dataCollectionModeIcons[mode]}
              label={labels.layout}
              onValueChange={onModeChange}
              options={documents2Modes.map((item) =>
                iconOption(
                  item,
                  labels.modes[item],
                  dataCollectionModeIcons[item],
                ),
              )}
              section={labels.layoutBy}
              value={mode}
            />
            {onSortChange ? (
              <Documents2RadioMenu<Documents2Sort>
                icon={SortAscendingIcon}
                label={labels.sort}
                onValueChange={onSortChange}
                options={documents2Sorts.map((item) =>
                  iconOption(item, labels.sorts[item], sortIcons[item]),
                )}
                section={labels.sortBy}
                value={sort}
              />
            ) : null}
            {mode === 'gallery' ? null : (
              <Documents2RadioMenu<Documents2GroupOption>
                icon={StackIcon}
                label={labels.group}
                onValueChange={(value) =>
                  onGroupByChange(pick(documents2GroupBys, value))
                }
                options={groupOptions.map((item) =>
                  iconOption(item, labels.groupings[item], groupIcons[item]),
                )}
                section={labels.groupBy}
                value={groupBy ?? documents2NoGroup}
              />
            )}
            {hasDocuments2Create({ onCreateLink, onCreateNote, onUpload }) ? (
              <Documents2CreateMenu
                accept={accept}
                labels={labels}
                onCreateLink={onCreateLink}
                onCreateNote={onCreateNote}
                onUpload={onUpload}
              />
            ) : null}
          </>
        )
      }
    />
  )
}
