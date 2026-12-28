import type { DayPickerLocale } from '@daypicker/react'
import type { ButtonProps } from '@tc96/primitives/button'
import type { MouseEvent, ReactElement, ReactNode, Ref } from 'react'
import type {
  ViewSettingsFilter,
  ViewSettingsFilterValues,
} from '../collection-toolbar/view-settings/components/view-settings-filter-section'
import type { ViewSettingsOption } from '../collection-toolbar/view-settings/components/view-settings-submenu'
import type { RecordPropertyDisplayLabels } from '../properties/composition/record-property-value/record-property-value'
import type { PersonPropertyOption } from '../properties/display/person/person-option-content'
import type { PropertyIcon } from '../properties/shared/property-catalog'
import type { SchedulePropertyLabels } from '../properties/shared/property-labels'
import type {
  RecordGroupActionIdOf,
  RecordGroupDefinition,
  RecordGroupFieldIdOf,
  RecordGroupIconName,
  RecordGroupSlotIdOf,
  RecordGroupValue,
} from './lib/record-group-schema'

export type RecordGroupVariant = 'card' | 'inset' | 'plain'

export type RecordGroupRowAlign = 'between' | 'start'

export type RecordGroupActionsAlign = 'between' | 'start'

export interface RecordGroupProps {
  /** Renders commands in the header, outside the trigger, so they stay when the group closes: `RecordGroupAction`, `RecordGroupActionMenu` and `RecordGroupFilter`. */
  actions?: ReactNode
  /** Places `actions` at the end of the header (`"between"`) or right after the title (`"start"`). */
  actionsAlign?: RecordGroupActionsAlign
  /** Shows `actions` only while the group is hovered or focused or their menu is open. A touch screen always shows them. */
  actionsOnHover?: boolean
  /** Places the chevron after the title and its count (`"end"`, the default) or before the title (`"start"`). */
  chevron?: 'end' | 'start'
  /** Sets the rows of the group, rendered inside the collapsible body. */
  children?: ReactNode
  /** Adds classes to the section. */
  className?: string
  /** When false, the group has no trigger or chevron and stays open; `open`, `defaultOpen` and `onOpenChange` are ignored. */
  collapsible?: boolean
  /** Renders a count in a neutral badge after the title, hidden while `loading`. */
  count?: ReactNode
  /** Sets whether an uncontrolled group starts open. */
  defaultOpen?: boolean
  /** Starts the group closed and drops the vertical padding of the body; it opens when it flips to false. */
  empty?: boolean
  /** Renders muted text while `empty`, not `loading` and without `error`. */
  emptyLabel?: ReactNode
  /** Renders an alert at the top of the body; it wins over `empty`. */
  error?: ReactNode
  /** Renders content at the end of the body; it hides with the body and while `loading`. */
  footer?: ReactNode
  /** Marks the group busy: rows show a skeleton in place of their values, labels stay, and the footer hides. */
  loading?: boolean
  /** Names the visually hidden status announced while `loading`. */
  loadingLabel?: string
  /** Called when the group asks to open or close, controlled or not. */
  onOpenChange?: (open: boolean) => void
  /** Controls whether the group is open. */
  open?: boolean
  /** Sets the heading that names the region; without it the group has no trigger and no landmark name. */
  title?: ReactNode
  /** Sets the surface of the group: `"plain"`, `"card"` or `"inset"`. */
  variant?: RecordGroupVariant
}

export type RecordGroupRowEmptyTone = 'default' | 'muted'

export type RecordGroupRowLabelWidth = 'default' | 'wide'

export interface RecordGroupRowProps {
  /** Keeps the value next to a fixed-width label (`"start"`) or pushes it to the end of the row (`"between"`). */
  align?: RecordGroupRowAlign
  /** Sets the value of the row. */
  children?: ReactNode
  /** Adds classes to the row. */
  className?: string
  /** Sets the color of a property with no value yet: the one of the text, or the muted one of the label, for a form where most rows start empty. */
  emptyTone?: RecordGroupRowEmptyTone
  /** Sets the label of the row. */
  label: ReactNode
  /** Sets the width of the label with `align="start"`: 112px, or 152px for a group whose labels do not fit. Every row of a group takes the same one. */
  labelWidth?: RecordGroupRowLabelWidth
  /** Renders an icon before the label. */
  leading?: ReactNode
}

export interface RecordGroupActionProps extends Omit<
  ButtonProps,
  'aria-label' | 'children' | 'size' | 'variant'
> {
  /** Renders an icon in place of the text; `label` stays as the name. */
  icon?: PropertyIcon
  /** Sets the text of the button, or its name with `icon`. */
  label: string
}

export interface RecordGroupActionMenuOption {
  /** Renders an icon before the label. */
  icon?: PropertyIcon
  /** Sets the text of the option. */
  label: string
  /** Identifies the option in `onSelect`. */
  value: string
}

export interface RecordGroupActionMenuItem {
  /** Marks a command that deletes or cannot be undone. */
  destructive?: boolean
  /** Renders an icon before the label. */
  icon?: PropertyIcon
  /** Identifies the item in `onSelect`. */
  id: string
  /** Sets the text of the item. */
  label: string
  /** Locks the item, which stays in the menu. */
  disabled?: boolean
  /** Makes the item a submenu where one option is chosen. */
  options?: readonly RecordGroupActionMenuOption[]
  /** Sets the chosen option of `options`. */
  value?: string | null
}

export interface RecordGroupActionMenuSeparator {
  /** Draws a line between the items before and after it. */
  type: 'separator'
}

export interface RecordGroupActionMenuProps {
  /** Disables the button that opens the menu. */
  disabled?: boolean
  /** Sets the icon of the button. */
  icon: PropertyIcon
  /** Lists the commands, with `{ type: 'separator' }` between groups. */
  items: readonly (RecordGroupActionMenuItem | RecordGroupActionMenuSeparator)[]
  /** Names the button and the menu. */
  label: string
  /** Called with the `id` of the chosen item, and with the option chosen in an item with `options`. */
  onSelect: (id: string, value?: string) => void
  /** Calls `onSelect` after the menu closed, for commands that move the focus, to a field for example: an open menu takes it back. */
  selectOnClose?: boolean
  /** Gives the button that opens the menu, to return the focus to it. */
  triggerRef?: Ref<HTMLButtonElement>
}

export type RecordGroupFilterOption = ViewSettingsOption

export type RecordGroupFilterField = ViewSettingsFilter

export type RecordGroupFilterValues = ViewSettingsFilterValues

export interface RecordGroupFilterProps {
  /** Sets the text of the clear filters row. */
  clearLabel?: string
  /** Sets the title of the filter section. */
  filterLabel?: string
  /** Lists the filter fields. */
  filters?: readonly RecordGroupFilterField[]
  /** Sets the selected values, by field id. */
  filterValues?: RecordGroupFilterValues
  /** Names the trigger and the popover; the trigger adds the number of selected values. */
  label: string
  /** Called with the new selected values. */
  onFilterValuesChange?: (values: RecordGroupFilterValues) => void
  /** Called with the chosen sort value. */
  onSortChange?: (value: string) => void
  /** Sets the title of the sort section. */
  sortLabel?: string
  /** Lists the sort options; without them no sort section renders. */
  sortOptions?: readonly RecordGroupFilterOption[]
  /** Sets the selected sort option. */
  sortValue?: string
}

export interface RecordGroupItemProps {
  /** Marks the row of the page the person is on: it keeps the background and its link gets `aria-current="page"`. */
  active?: boolean
  /** Adds classes to the row. */
  className?: string
  /** Makes the title a link that covers the row. */
  href?: string
  /** Renders an icon before the title. */
  leading?: ReactNode
  /** Renders text at the end of the row that describes it, such as a date, an amount or a `StatusBadge`; it opens the row like the title does. */
  meta?: ReactNode
  /** Called when the row opens; without `href` or `render` the title is a button that covers the row. */
  onClick?: (event: MouseEvent<HTMLElement>) => void
  /** Replaces the element of the title, such as a router link or an `a` with `download`; it carries its own target. */
  render?: ReactElement
  /** Sets the subject of the row; it truncates first. */
  title: ReactNode
  /** Renders controls after `meta`, above the link of the row; each carries its own accessible name. */
  trailing?: ReactNode
  /** Shows `trailing` only while the row is hovered or focused or its menu is open. A touch screen always shows it. */
  trailingOnHover?: boolean
}

export interface RecordGroupCollapsibleItemProps {
  /** Sets the sub-items, one `RecordGroupItem` each. */
  children?: ReactNode
  /** Adds classes to the item. */
  className?: string
  /** Sets whether an uncontrolled item starts open; it starts closed by default. */
  defaultOpen?: boolean
  /** Renders text at the end of the row that describes it: a `StatusBadge`, then a date or an amount. */
  meta?: ReactNode
  /** Called when the item asks to open or close. */
  onOpenChange?: (open: boolean) => void
  /** Controls whether the item is open. */
  open?: boolean
  /** Sets the subject of the row, the button that opens and closes the sub-items. */
  title: ReactNode
  /** Renders controls after `meta`; each carries its own accessible name and does not fold the item. */
  trailing?: ReactNode
}

export interface RecordGroupSubgroupProps {
  /** Sets the content of the subgroup. */
  children?: ReactNode
  /** Adds classes to the subgroup. */
  className?: string
  /** Renders a count after the title. */
  count?: ReactNode
  /** Sets whether an uncontrolled subgroup starts open; it starts closed by default. */
  defaultOpen?: boolean
  /** Renders text at the end of the trigger. */
  meta?: ReactNode
  /** Called when the subgroup asks to open or close. */
  onOpenChange?: (open: boolean) => void
  /** Controls whether the subgroup is open. */
  open?: boolean
  /** Sets the title, inside an `h3` that wraps the trigger. */
  title: ReactNode
}

export interface RecordGroupMetricsProps {
  /** Sets the `RecordGroupMetric` tiles. */
  children?: ReactNode
  /** Adds classes to the grid. */
  className?: string
}

export interface RecordGroupMetricProps {
  /** Adds classes to the tile. */
  className?: string
  /** Renders a decorative icon at the end of the label. */
  icon?: PropertyIcon
  /** Sets the label of the tile. */
  label: ReactNode
  /** Sets the gauge fill, from 0 to 1; without it no gauge renders. */
  progress?: number
  /** Renders muted text after the value, such as the goal. */
  target?: ReactNode
  /** Sets the value of the tile. */
  value: ReactNode
}

export const countActiveRecordGroupFilters = (
  values: RecordGroupFilterValues | undefined,
) =>
  Object.values(values ?? {}).reduce(
    (count, selected) => count + selected.length,
    0,
  )

export interface RecordGroupDisplayLabels extends RecordPropertyDisplayLabels {
  schedule?: Partial<SchedulePropertyLabels>
}

export interface RecordGroupViewLabels {
  /** Names the add button, or the menu of types. */
  add: string
  /** Sets the text of the clear filters row. */
  clearFilters: string
  /** Shows while the group has nothing to list and no filter is active. */
  empty: string
  /** Names the filter trigger. */
  filter: string
  /** Sets the title of the filter section. */
  filters: string
  /** Names the actions menu of a list item, followed by the item title. */
  itemActions: string
  /** Names the checkbox of a list item, followed by the item title. */
  itemCheck?: string
  /** Shows inside a list item whose `items` is empty. */
  itemEmpty?: string
  /** Names the status announced while `loading`. */
  loading: string
  /** Shows when the active filters leave nothing to list. */
  noMatches: string
  /** Sets the title of the sort section. */
  sort: string
  /** Sets the text of the view all button. */
  viewAll: string
}

export interface RecordGroupViewProps<
  S extends RecordGroupDefinition = RecordGroupDefinition,
> {
  /** Places the header actions at the end of the header or right after the title. */
  actionsAlign?: RecordGroupActionsAlign
  /** Adds classes to the section. */
  className?: string
  /** When false, the group has no trigger and stays open. */
  collapsible?: boolean
  /** Places the chevron after the title (`"end"`, the default) or before it (`"start"`). */
  chevron?: 'end' | 'start'
  /** Replaces the count of a list, such as the total when only one page is loaded; `false` hides it. */
  count?: number | false
  /** Sets whether an uncontrolled group starts open. */
  defaultOpen?: boolean
  /** Texts of the property displays of a `fields` schema, by display. */
  displayLabels?: RecordGroupDisplayLabels
  /** Renders an alert above the entries, or in their place when there are none. */
  error?: string
  /** Selected filter values, by filter id of the schema. */
  filterValues?: RecordGroupFilterValues
  /** Renders content at the end of the body, such as a button that loads more items or the totals of a list; it hides while `loading`. */
  footer?: ReactNode
  /** Adds names to the icon names the vocabulary resolves; a name without a match renders no icon. */
  icons?: Readonly<Record<RecordGroupIconName, PropertyIcon>>
  /** Overrides the default English texts; the `labels` of the schema win over this prop. */
  labels?: Partial<RecordGroupViewLabels>
  /** Keeps the labels and swaps every value for a skeleton. */
  loading?: boolean
  /** DayPicker locale of the calendars of `date` and `schedule` fields, such as `ptBR` from `@daypicker/react/locale`; follows `locale` by default. */
  calendarLocale?: DayPickerLocale
  /** BCP 47 locale of the dates. */
  locale?: string
  /** Called with the chosen add type id, or none without types; the add action renders only with it. */
  onAdd?: (itemId?: string) => void
  /** Called with the next filter values; the filter renders only when the schema has filters or sort options. */
  onFilterValuesChange?: (values: RecordGroupFilterValues) => void
  /** Called with the id of a list item and of the action chosen on it, and with the option chosen in an action with `options`; without it no item action renders. */
  onItemAction?: (itemId: string, actionId: string, value?: string) => void
  /** Called with the id of a list item and the next state of its checkbox; without it the checkboxes are read-only. */
  onItemCheckedChange?: (itemId: string, checked: boolean) => void
  /** Called with the id of a list item that has no `href`; without it such an item is not a button. */
  onItemOpen?: (itemId: string) => void
  /** Called when the group asks to open or close. */
  onOpenChange?: (open: boolean) => void
  /** Called with the chosen sort value. */
  onSortChange?: (value: string) => void
  /** Called with the whole value, the changed field replaced, and its id; without it the fields are read-only. */
  onValueChange?: (
    next: RecordGroupValue<S>,
    details: { readonly id: RecordGroupFieldIdOf<S> },
  ) => void
  /** Called by the view all button; the button renders only with it. */
  onViewAll?: () => void
  /** Controls whether the group is open. */
  open?: boolean
  /** Options that come from the server, by field id or by the id of an item action; they win over the options of the schema. */
  options?: Readonly<
    Partial<
      Record<
        RecordGroupActionIdOf<S> | RecordGroupFieldIdOf<S>,
        readonly PersonPropertyOption[]
      >
    >
  >
  /** Renders the element of a list item with `href`; an `a` by default. */
  renderLink?: (href: string) => ReactElement
  /** The group to render, built with `defineRecordGroup`. */
  schema: S
  /** Sets the content of each `slot` field, by field id; a field without content does not show. */
  slots?: Readonly<Partial<Record<RecordGroupSlotIdOf<S>, ReactNode>>>
  /** Sets the selected sort option. */
  sortValue?: string
  /** IANA time zone of the dates; the viewer's zone by default. */
  timeZone?: string
  /** The entries: field values by id, list items, or metric values by id; missing, the group is empty. */
  value?: RecordGroupValue<S>
  /** Sets the surface of the group. */
  variant?: RecordGroupVariant
}

export {
  countRecordGroupValue,
  defineRecordGroup,
  type RecordGroupActionIdOf,
  type RecordGroupAddItemDefinition,
  type RecordGroupAddSeparatorDefinition,
  type RecordGroupAppearance,
  type RecordGroupBadgeField,
  type RecordGroupBadgeValue,
  type RecordGroupCountLabel,
  type RecordGroupDateField,
  type RecordGroupDateTimeField,
  type RecordGroupDefinition,
  type RecordGroupDisplay,
  type RecordGroupEmailField,
  type RecordGroupField,
  type RecordGroupFieldIdOf,
  type RecordGroupFieldKind,
  type RecordGroupFieldsDefinition,
  type RecordGroupFieldsValue,
  type RecordGroupFieldValueOf,
  type RecordGroupFilterDefinition,
  type RecordGroupIconName,
  type RecordGroupItemActionDefinition,
  type RecordGroupListDefinition,
  type RecordGroupListItem,
  type RecordGroupListSectionDefinition,
  type RecordGroupMetricDefinition,
  type RecordGroupMetricsDefinition,
  type RecordGroupMetricsValue,
  type RecordGroupMetricValue,
  type RecordGroupMoneyField,
  type RecordGroupNumberField,
  type RecordGroupPeopleField,
  type RecordGroupPersonField,
  type RecordGroupPhoneField,
  type RecordGroupScheduleField,
  type RecordGroupScheduleValue,
  type RecordGroupSchema,
  type RecordGroupSchemaLabels,
  type RecordGroupSchemaOption,
  type RecordGroupSelectField,
  type RecordGroupSlotField,
  type RecordGroupSlotIdOf,
  type RecordGroupTagsField,
  type RecordGroupTextField,
  type RecordGroupToggleField,
  type RecordGroupTone,
  type RecordGroupValue,
} from './lib/record-group-schema'
