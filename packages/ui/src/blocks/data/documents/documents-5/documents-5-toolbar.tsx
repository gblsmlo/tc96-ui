import {
  ClockCounterClockwiseIcon,
  type Icon as PhosphorIcon,
  RowsIcon,
  ShapesIcon,
  SortAscendingIcon,
  StackIcon,
  TextTIcon,
  UserCircleIcon,
  UserIcon,
} from '@phosphor-icons/react'
import { MenuSeparator } from '@tc96/ui/menu'
import {
  type ViewSettingsOption,
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/ui/patterns/view-settings/components'
import type { ReactNode } from 'react'
import { DataCollectionSettingsToolbar } from '../../shared/collection/data-collection-settings-toolbar'
import {
  Documents5CreateMenu,
  type Documents5CreateMenuProps,
  hasDocuments5Create,
} from './documents-5-create-menu'
import {
  documents5GroupBys,
  documents5Modes,
  documents5NoGroup,
  documents5Sorts,
  documents5TypeIcons,
  documents5Types,
} from './documents-5-options'
import type {
  Documents5GroupBy,
  Documents5Labels,
  Documents5Mode,
  Documents5Person,
  Documents5Sort,
  Documents5Type,
} from './types'

export interface Documents5ToolbarProps
  extends Omit<Documents5CreateMenuProps, 'labels'> {
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy: Documents5GroupBy | null
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: Documents5Labels
  /** Shows the loading state. */
  loading: boolean
  /** The active layout. The block keeps it locally when absent. */
  mode: Documents5Mode
  /** Called with the new grouping when the user changes it. */
  onGroupByChange: (groupBy: Documents5GroupBy | null) => void
  /** Called with the new layout when the user changes it. */
  onModeChange: (mode: Documents5Mode) => void
  /** Called with the new owner id, or `null`, when the user changes the owner filter. */
  onOwnerFilterChange?: (ownerId: string | null) => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: Documents5Sort) => void
  /** Called with the new type filter when the user changes it. */
  onTypeFilterChange?: (type: Documents5Type | null) => void
  /** Id of the owner the list is filtered by; `null` means every owner. */
  ownerFilter: string | null
  /** People catalog for the owner, creator and avatar cells. */
  people: readonly Documents5Person[]
  /** The active sort; `null` means the default order. The block keeps it locally when absent. */
  sort: Documents5Sort
  /** The active type filter. */
  typeFilter: Documents5Type | null
  /** Props of the view switcher; the switcher renders only when set. */
  viewSwitcher: ReactNode
}

type Documents5GroupOption = Documents5GroupBy | typeof documents5NoGroup

const groupOptions: readonly Documents5GroupOption[] = [
  documents5NoGroup,
  ...documents5GroupBys,
]

const sortIcons = {
  name: TextTIcon,
  owner: UserIcon,
  type: ShapesIcon,
  updated: ClockCounterClockwiseIcon,
} as const satisfies Record<Documents5Sort, PhosphorIcon>

const groupIcons = {
  none: RowsIcon,
  owner: UserIcon,
  type: ShapesIcon,
} as const satisfies Record<Documents5GroupOption, PhosphorIcon>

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

/** Toolbar of `Documents5`: composes the collection toolbar, the view settings menu and the primary action. Reports every change through its callbacks; it never filters or fetches. */
export function Documents5Toolbar({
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
}: Readonly<Documents5ToolbarProps>) {
  const showType = Boolean(onTypeFilterChange)
  const showOwner = Boolean(onOwnerFilterChange) && people.length > 0
  const showGroup = mode !== 'gallery'
  const activeFilterCount =
    (showType && typeFilter ? 1 : 0) + (showOwner && ownerFilter ? 1 : 0)

  return (
    <DataCollectionSettingsToolbar<Documents5Mode>
      actions={
        hasDocuments5Create({ onCreateLink, onCreateNote, onUpload }) ? (
          <Documents5CreateMenu
            accept={accept}
            labels={labels}
            onCreateLink={onCreateLink}
            onCreateNote={onCreateNote}
            onUpload={onUpload}
          />
        ) : undefined
      }
      activeFilterCount={activeFilterCount}
      labels={labels}
      left={viewSwitcher}
      loading={loading}
      mode={mode}
      modeLabels={labels.modes}
      modes={documents5Modes}
      onClearFilters={() => {
        if (showType) onTypeFilterChange?.(null)
        if (showOwner) onOwnerFilterChange?.(null)
      }}
      onModeChange={onModeChange}
    >
      {onSortChange || showGroup ? (
        <ViewSettingsSection label={labels.display}>
          {onSortChange ? (
            <ViewSettingsSubmenu<Documents5Sort>
              icon={SortAscendingIcon}
              label={labels.sortBy}
              onValueChange={onSortChange}
              options={documents5Sorts.map((item) =>
                iconOption(item, labels.sorts[item], sortIcons[item]),
              )}
              value={sort}
            />
          ) : null}
          {showGroup ? (
            <ViewSettingsSubmenu<Documents5GroupOption>
              icon={StackIcon}
              label={labels.groupBy}
              onValueChange={(value) =>
                onGroupByChange(pick(documents5GroupBys, value))
              }
              options={groupOptions.map((item) =>
                iconOption(item, labels.groupings[item], groupIcons[item]),
              )}
              value={groupBy ?? documents5NoGroup}
            />
          ) : null}
        </ViewSettingsSection>
      ) : null}
      {showType || showOwner ? (
        <>
          {onSortChange || showGroup ? <MenuSeparator /> : null}
          <ViewSettingsSection label={labels.filters}>
            {showType ? (
              <ViewSettingsSubmenu<Documents5Type>
                icon={ShapesIcon}
                label={labels.filterBy.type}
                onValueChange={(value) => onTypeFilterChange?.(value)}
                options={documents5Types.map((type) =>
                  iconOption(
                    type,
                    labels.types[type],
                    documents5TypeIcons[type],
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
        </>
      ) : null}
    </DataCollectionSettingsToolbar>
  )
}
