import type { StatusType } from '../../../status-badge/core'
import type { PhoneCountryCode } from '../../../properties/display/phone-input/countries'

export type RecordGroupIconName = string

export type RecordGroupTone =
  'danger' | 'info' | 'neutral' | 'success' | 'warning'

export interface RecordGroupAppearance {
  readonly kind: 'priority' | 'status'
  readonly value: string
}

export interface RecordGroupSchemaOption<V extends string = string> {
  readonly value: V
  readonly label: string
  readonly icon?: RecordGroupIconName
  readonly appearance?: RecordGroupAppearance
  /** In a `tags` field, choosing this option clears the others, and choosing another clears this one. */
  readonly exclusive?: boolean
  readonly fallback?: string
  readonly imageUrl?: string
  readonly supportingLabel?: string
}

interface RecordGroupFieldBase {
  readonly id: string
  readonly label: string
  readonly icon?: RecordGroupIconName
  readonly placeholder?: string
  readonly readOnly?: boolean
}

interface RecordGroupFieldWithOptions extends RecordGroupFieldBase {
  readonly options?: readonly RecordGroupSchemaOption[]
}

export interface RecordGroupSelectField extends RecordGroupFieldWithOptions {
  readonly kind: 'select'
  readonly allowEmpty?: boolean
  /** Opens the list with a search field; for a long list. */
  readonly searchable?: boolean
  /** The icon inside the value when the chosen option has none; `icon` is the one beside the label. */
  readonly valueIcon?: RecordGroupIconName
}

export interface RecordGroupPersonField extends RecordGroupFieldWithOptions {
  readonly kind: 'person'
  readonly display?: 'avatar' | 'full'
}

export interface RecordGroupPeopleField extends RecordGroupFieldWithOptions {
  readonly kind: 'people'
  readonly display?: 'chips' | 'stack'
}

export interface RecordGroupCountLabel {
  readonly one: string
  readonly other: string
}

export interface RecordGroupTagsField extends RecordGroupFieldWithOptions {
  readonly kind: 'tags'
  readonly display?: 'chips' | 'count' | 'summary'
  /** `false` keeps the last choice: it cannot be cleared. */
  readonly allowEmpty?: boolean
  /** The icon inside the value, in place of the tag; `icon` is the one beside the label. */
  readonly valueIcon?: RecordGroupIconName
  readonly countLabel?: RecordGroupCountLabel
}

export interface RecordGroupDateField extends RecordGroupFieldBase {
  readonly kind: 'date'
  readonly allowClear?: boolean
}

export interface RecordGroupTextField extends RecordGroupFieldBase {
  readonly kind: 'text'
  readonly copyable?: boolean
  /** Shows the whole text under the label, wrapped and with its line breaks; it is read-only. */
  readonly multiline?: boolean
}

export interface RecordGroupEmailField extends RecordGroupFieldBase {
  readonly kind: 'email'
}

export interface RecordGroupPhoneField extends RecordGroupFieldBase {
  readonly kind: 'phone'
  readonly defaultCountry?: PhoneCountryCode
}

export interface RecordGroupMoneyField extends RecordGroupFieldBase {
  readonly kind: 'money'
  readonly allowNegative?: boolean
  readonly currency?: string
}

export interface RecordGroupNumberField extends RecordGroupFieldBase {
  readonly kind: 'number'
  readonly allowNegative?: boolean
}

export interface RecordGroupToggleField extends RecordGroupFieldBase {
  readonly kind: 'toggle'
}

export interface RecordGroupBadgeField extends RecordGroupFieldBase {
  readonly kind: 'badge'
}

export interface RecordGroupDateTimeField extends RecordGroupFieldBase {
  readonly kind: 'dateTime'
}

export interface RecordGroupScheduleField extends RecordGroupFieldBase {
  readonly kind: 'schedule'
}

/** A row whose content comes from the `slots` prop, for what no kind shows; without `label` it takes the whole width. It holds no value. */
export interface RecordGroupSlotField {
  readonly kind: 'slot'
  readonly id: string
  readonly label?: string
  readonly icon?: RecordGroupIconName
}

export type RecordGroupField =
  | RecordGroupBadgeField
  | RecordGroupDateField
  | RecordGroupDateTimeField
  | RecordGroupEmailField
  | RecordGroupMoneyField
  | RecordGroupNumberField
  | RecordGroupPeopleField
  | RecordGroupPersonField
  | RecordGroupPhoneField
  | RecordGroupScheduleField
  | RecordGroupSelectField
  | RecordGroupSlotField
  | RecordGroupTagsField
  | RecordGroupTextField
  | RecordGroupToggleField

export type RecordGroupFieldKind = RecordGroupField['kind']

export interface RecordGroupMetricDefinition {
  readonly id: string
  readonly label: string
  readonly icon?: RecordGroupIconName
}

export interface RecordGroupAddItemDefinition {
  readonly id: string
  readonly label: string
  readonly icon?: RecordGroupIconName
  readonly disabled?: boolean
}

export interface RecordGroupAddSeparatorDefinition {
  readonly type: 'separator'
}

export interface RecordGroupItemActionDefinition {
  readonly id: string
  readonly label: string
  readonly icon?: RecordGroupIconName
  readonly destructive?: boolean
  /** Makes the action a submenu with one choice; the item gives the chosen one in `actionValues`. */
  readonly options?: readonly RecordGroupSchemaOption[]
}

export interface RecordGroupListSectionDefinition {
  /** When false, the subgroup has no chevron and stays open. */
  readonly collapsible?: boolean
  /** When false, the title has no number of items. */
  readonly count?: boolean
  readonly id: string
  readonly label: string
}

export interface RecordGroupFilterDefinition {
  readonly id: string
  readonly label: string
  readonly allLabel?: string
  readonly options: readonly RecordGroupSchemaOption[]
}

export interface RecordGroupSchemaLabels {
  readonly add?: string
  readonly clearFilters?: string
  readonly empty?: string
  readonly filter?: string
  readonly filters?: string
  readonly itemActions?: string
  readonly itemCheck?: string
  readonly loading?: string
  readonly noMatches?: string
  readonly sort?: string
  readonly viewAll?: string
}

interface RecordGroupDefinitionBase {
  readonly title: string
  readonly labels?: RecordGroupSchemaLabels
  readonly add?: {
    readonly items?: readonly (
      RecordGroupAddItemDefinition | RecordGroupAddSeparatorDefinition
    )[]
  }
  readonly filters?: readonly RecordGroupFilterDefinition[]
  readonly sortOptions?: readonly RecordGroupSchemaOption[]
}

export interface RecordGroupFieldsDefinition extends RecordGroupDefinitionBase {
  readonly display: 'fields'
  readonly align?: 'between' | 'start'
  readonly fields: readonly RecordGroupField[]
}

export interface RecordGroupListDefinition extends RecordGroupDefinitionBase {
  readonly display: 'list'
  readonly icon?: RecordGroupIconName
  /** `plain` draws the icon of the items with no frame, in the color of their `tone`. Defaults to `frame`. */
  readonly iconVariant?: 'frame' | 'plain'
  readonly actions?: readonly RecordGroupItemActionDefinition[]
  /** Subgroups of the items, in order; an item joins one by its `section`, and one with no items does not show. */
  readonly sections?: readonly RecordGroupListSectionDefinition[]
}

export interface RecordGroupMetricsDefinition extends RecordGroupDefinitionBase {
  readonly display: 'metrics'
  readonly metrics: readonly RecordGroupMetricDefinition[]
}

export type RecordGroupDefinition =
  | RecordGroupFieldsDefinition
  | RecordGroupListDefinition
  | RecordGroupMetricsDefinition

export type RecordGroupDisplay = RecordGroupDefinition['display']

// A `unique symbol` key fails with TS4023 in the .d.ts of a schema that spreads another.
export type RecordGroupSchema<
  D extends RecordGroupDefinition = RecordGroupDefinition,
> = D & { readonly '~recordGroupSchema'?: true }

export interface RecordGroupBadgeValue {
  readonly label: string
  /** What the status means; sets the color and the icon of the `StatusBadge`. */
  readonly status?: StatusType
  readonly text?: string
}

export interface RecordGroupScheduleValue {
  readonly day: string | null
  readonly allDay?: boolean
  readonly startTime?: string
  readonly endTime?: string
}

export interface RecordGroupListItem {
  readonly id: string
  readonly title: string
  readonly text?: string
  /** The full form of `text`, shown when the pointer rests on it, such as the exact time of "2 days ago". */
  readonly textTitle?: string
  readonly icon?: RecordGroupIconName
  readonly tone?: RecordGroupTone
  readonly badge?: Omit<RecordGroupBadgeValue, 'text'>
  readonly href?: string
  readonly actions?: readonly string[]
  /** Names the item in its checkbox and its actions, in place of the title, when two items share one. */
  readonly actionsName?: string
  /** The chosen option of each action with `options`, by action id. */
  readonly actionValues?: Readonly<Record<string, string | null>>
  /** Shows the avatar of a person in place of the icon. */
  readonly person?: { readonly name: string; readonly imageUrl?: string }
  /** Shows a checkbox in place of the icon; a checked item has its title struck through. */
  readonly checked?: boolean
  /** Locks the checkbox of this item. */
  readonly checkDisabled?: boolean
  /** Shows a spinner in place of the icon and locks the checkbox and the actions. */
  readonly pending?: boolean
  /** Folds these items under this one, closed at first: its title opens them instead of the item, and a chevron takes the place of the icon, the avatar and the checkbox. An empty list shows `labels.itemEmpty`. */
  readonly items?: readonly Omit<RecordGroupListItem, 'items' | 'section'>[]
  /** The id of the schema section that holds the item. */
  readonly section?: string
}

export interface RecordGroupMetricValue {
  readonly value: number | string
  readonly target?: string
  readonly progress?: number
}

type OptionValueOf<F> = F extends {
  readonly options: readonly { readonly value: infer V }[]
}
  ? V
  : string

export type RecordGroupFieldValueOf<F> = F extends { readonly kind: 'badge' }
  ? RecordGroupBadgeValue | null
  : F extends { readonly kind: 'schedule' }
    ? RecordGroupScheduleValue | null
    : F extends { readonly kind: 'people' | 'tags' }
      ? readonly OptionValueOf<F>[]
      : F extends { readonly kind: 'person' | 'select' }
        ? OptionValueOf<F> | null
        : F extends { readonly kind: 'money' | 'number' }
          ? number | null
          : F extends { readonly kind: 'toggle' }
            ? boolean
            : string | null

type FieldsOf<D> = D extends { readonly fields: readonly (infer F)[] }
  ? F
  : never

type MetricsOf<D> = D extends { readonly metrics: readonly (infer M)[] }
  ? M
  : never

export type RecordGroupFieldIdOf<D> =
  FieldsOf<D> extends infer F
    ? F extends { readonly id: infer Id extends string }
      ? Id
      : never
    : never

export type RecordGroupActionIdOf<D> = D extends {
  readonly actions: readonly (infer A)[]
}
  ? A extends { readonly id: infer Id extends string }
    ? Id
    : never
  : never

export type RecordGroupSlotIdOf<D> =
  FieldsOf<D> extends infer F
    ? F extends { readonly kind: 'slot'; readonly id: infer Id extends string }
      ? Id
      : never
    : never

export type RecordGroupFieldsValue<D> = {
  readonly [
    F in FieldsOf<D> as F extends { readonly kind: 'slot' }
      ? never
      : F extends { readonly id: infer Id extends string }
        ? Id
        : never
  ]?: RecordGroupFieldValueOf<F>
}

export type RecordGroupMetricsValue<D> = {
  readonly [
    M in MetricsOf<D> as M extends {
      readonly id: infer Id extends string
    }
      ? Id
      : never
  ]?: RecordGroupMetricValue
}

export type RecordGroupValue<D> = D extends { readonly display: 'fields' }
  ? RecordGroupFieldsValue<D>
  : D extends { readonly display: 'metrics' }
    ? RecordGroupMetricsValue<D>
    : readonly RecordGroupListItem[]

export type RecordGroupRawFieldValue =
  | RecordGroupBadgeValue
  | RecordGroupScheduleValue
  | boolean
  | number
  | string
  | null
  | readonly string[]

function fail(message: string): never {
  throw new Error(`defineRecordGroup: ${message}`)
}

function assertUnique(ids: readonly string[], what: string) {
  const seen = new Set<string>()
  for (const id of ids) {
    if (id === '') fail(`a ${what} has an empty id`)
    if (seen.has(id)) fail(`duplicate ${what} "${id}"`)
    seen.add(id)
  }
}

function validate(schema: RecordGroupDefinition) {
  if (schema.display === 'fields') {
    assertUnique(
      schema.fields.map((field) => field.id),
      'field',
    )
    for (const field of schema.fields) {
      if ('options' in field && field.options) {
        assertUnique(
          field.options.map((option) => option.value),
          `option of "${field.id}"`,
        )
      }
    }
  }
  if (schema.display === 'list') {
    assertUnique(
      (schema.actions ?? []).map((action) => action.id),
      'item action',
    )
    assertUnique(
      (schema.sections ?? []).map((section) => section.id),
      'section',
    )
  }
  if (schema.display === 'metrics') {
    assertUnique(
      schema.metrics.map((metric) => metric.id),
      'metric',
    )
  }
  assertUnique(
    (schema.filters ?? []).map((filter) => filter.id),
    'filter',
  )
  assertUnique(
    (schema.add?.items ?? []).flatMap((item) =>
      'type' in item ? [] : [item.id],
    ),
    'add item',
  )
}

export function defineRecordGroup<const D extends RecordGroupDefinition>(
  schema: D,
): RecordGroupSchema<D> {
  validate(schema)
  return schema
}

export function countRecordGroupValue(
  schema: RecordGroupDefinition,
  value: unknown,
): number {
  if (schema.display === 'list') {
    return Array.isArray(value) ? value.length : 0
  }
  const record = (value ?? {}) as Readonly<Record<string, unknown>>
  const ids =
    schema.display === 'fields'
      ? schema.fields.map((field) => field.id)
      : schema.metrics.map((metric) => metric.id)
  return ids.filter((id) => record[id] !== undefined).length
}
