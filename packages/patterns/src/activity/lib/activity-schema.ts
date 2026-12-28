import { calendarDateKey } from '@tc96/core/helpers/calendar-date'
import {
  dayOffsetInTimeZone,
  defaultDateLocale,
  formatDate,
  formatRelativeDay,
  parseIsoDate,
  resolveTimeZone,
} from '@tc96/core/helpers/date'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'
import {
  type DomainState,
  domainStateCategory,
  enVocabularyLabels,
  ptBRVocabularyLabels,
  type StatusCategory,
} from '@tc96/primitives/lib/vocabulary'

export type ActivityKind = 'action' | 'comment' | 'connector'

export const activityKinds: readonly ActivityKind[] = [
  'action',
  'comment',
  'connector',
]

export type ActivityVariant = 'card' | 'plain'

export type ActivityCommentVariant = 'card' | 'plain'

export type ActivityFilterId = 'actor' | 'connector' | 'kind'

/** How the feed divides its entries: by calendar day, by who did it, by kind, or in one list. */
export type ActivityGroupBy = 'actor' | 'day' | 'kind' | 'none'

export type ActivityIconName = string

export interface ActivityLabels {
  readonly clearFilters?: string
  readonly commented?: string
  readonly edited?: string
  readonly empty: string
  /** Names the menu of an entry, before what the entry says. */
  readonly entryActions?: string
  readonly filter: string
  readonly filterSection?: string
  readonly kind?: { readonly [K in ActivityKind]: string }
  /** Names the command of the menu of a new entry that marks it as read. */
  readonly markEntryRead?: string
  /** Names the command of the header menu that marks everything as read. */
  readonly markRead?: string
  /** Takes the place of the time in a comment on its way to the server. */
  readonly sending?: string
  readonly title: string
  /** The badge after the title; `{count}` is how many are new. */
  readonly unreadCount?: { readonly one: string; readonly other: string }
  /** Names a run of folded updates, always two or more; `{count}` is how many and `{actors}` who made them. */
  readonly updates?: string
}

export interface ActivityConnectorDefinition {
  readonly icon?: ActivityIconName
  readonly id: string
  readonly label: string
}

export interface ActivityConnectorStateDefinition {
  readonly category: DomainState | StatusCategory
  readonly id: string
  readonly label?: string
}

export interface ActivityFilterDefinition {
  readonly allLabel: string
  readonly icon?: ActivityIconName
  readonly id: ActivityFilterId
  readonly label: string
}

export interface ActivitySortOption {
  readonly label: string
  readonly value: string
}

export interface ActivitySortDefinition {
  readonly default: string
  readonly label: string
  readonly options: readonly ActivitySortOption[]
}

export interface ActivityGroupByOption {
  readonly label: string
  readonly value: ActivityGroupBy
}

export interface ActivityGroupByDefinition {
  readonly default: ActivityGroupBy
  readonly label: string
  readonly options: readonly ActivityGroupByOption[]
}

export interface ActivityDefinition {
  readonly comment?: { readonly variant: ActivityCommentVariant }
  readonly connectors?: readonly ActivityConnectorDefinition[]
  readonly connectorStates?: readonly ActivityConnectorStateDefinition[]
  readonly filters?: readonly ActivityFilterDefinition[]
  /** The groupings the header menu offers; without it the feed is grouped by day. */
  readonly groupBy?: ActivityGroupByDefinition
  readonly labels: ActivityLabels
  readonly sort?: ActivitySortDefinition
  readonly version: number
}

type IdOf<T> = T extends { readonly id: infer I extends string } ? I : never

export type ConnectorIdOf<D> = D extends { readonly connectors?: infer C }
  ? C extends readonly (infer E)[]
    ? IdOf<E>
    : never
  : never

export type ConnectorStateIdOf<D> = D extends {
  readonly connectorStates?: infer C
}
  ? C extends readonly (infer E)[]
    ? IdOf<E>
    : never
  : never

export type SortValueOf<D> = D extends { readonly sort?: infer S }
  ? S extends {
      readonly options: readonly { readonly value: infer V extends string }[]
    }
    ? V
    : never
  : never

export interface ActivityPerson {
  readonly id: string
  readonly imageUrl?: string
  readonly label: string
}

export type ActivityActor<D = ActivityDefinition> =
  | {
      readonly id: string
      readonly imageUrl?: string
      readonly kind: 'person'
      readonly label: string
    }
  | {
      readonly icon?: ActivityIconName
      readonly id: string
      readonly kind: 'system'
      readonly label: string
    }
  | { readonly connector: ConnectorIdOf<D>; readonly kind: 'connector' }

export type ActivityPersonActor = Extract<ActivityActor, { kind: 'person' }>

interface ActivityEntryBase {
  readonly at: string
  readonly id: string
}

export interface ActivityActionEntry<
  D = ActivityDefinition,
> extends ActivityEntryBase {
  readonly actor: ActivityActor<D>
  readonly kind: 'action'
  readonly object?: string
  readonly preposition?: string
  readonly subject?: string
  readonly verb: string
}

export interface ActivityCommentEntry extends ActivityEntryBase {
  readonly actor: ActivityPersonActor
  readonly body: string
  readonly edited?: boolean
  readonly kind: 'comment'
  /** Shows `labels.sending` in place of the time, while the server has not confirmed the comment. */
  readonly pending?: boolean
  /** Answers to this comment, oldest first, drawn under it; one level only, so the replies of a reply are ignored. */
  readonly replies?: readonly ActivityCommentEntry[]
  readonly verb?: string
}

export interface ActivityConnectorEntry<
  D = ActivityDefinition,
> extends ActivityEntryBase {
  /** The whole text of what the connector brought, such as a publication, under the state; its line breaks are kept. */
  readonly body?: string
  readonly connector: ConnectorIdOf<D>
  readonly detail?: string
  readonly kind: 'connector'
  readonly object?: string
  readonly state: ConnectorStateIdOf<D>
  readonly verb: string
}

export type ActivityEntry<D = ActivityDefinition> =
  ActivityActionEntry<D> | ActivityCommentEntry | ActivityConnectorEntry<D>

export interface ActivityFilterValues<D = ActivityDefinition> {
  readonly actor?: readonly string[]
  readonly connector?: readonly ConnectorIdOf<D>[]
  readonly kind?: readonly ActivityKind[]
}

export interface ActivityValue<D = ActivityDefinition> {
  readonly filters: ActivityFilterValues<D>
  /** Without it the feed takes the default of the schema, then `day`. */
  readonly groupBy?: ActivityGroupBy
  readonly sort?: SortValueOf<D>
}

export interface ActivityResolvedState {
  readonly category: StatusCategory
  readonly label: string
}

export interface ActivityFilterOption {
  readonly icon?: ActivityIconName
  readonly label: string
  readonly value: string
}

export interface ActivityFilterField {
  readonly allLabel: string
  readonly icon?: ActivityIconName
  readonly id: ActivityFilterId
  readonly label: string
  readonly options: readonly ActivityFilterOption[]
}

export interface ActivityDay<E> {
  readonly dayOffset: number
  readonly entries: readonly E[]
  readonly key: string
  readonly label: string
}

export interface ActivityGroupOptions {
  readonly locale?: string
  readonly now: Date
  readonly timeZone?: string
}

const filterIds: readonly ActivityFilterId[] = ['kind', 'actor', 'connector']

const groupBys: readonly ActivityGroupBy[] = ['day', 'actor', 'kind', 'none']

const relativeDayOffsets: readonly number[] = [-1, 0, 1]

function fail(message: string): never {
  throw new Error(`defineActivity: ${message}`)
}

function findDuplicate(ids: readonly string[]): string | undefined {
  return ids.find((id, index) => ids.indexOf(id) !== index)
}

function validateDefinition(schema: ActivityDefinition) {
  if (!Number.isInteger(schema.version) || schema.version < 1) {
    fail('version must be a positive integer')
  }
  const connectors = schema.connectors ?? []
  const connectorDuplicate = findDuplicate(connectors.map(({ id }) => id))
  if (connectorDuplicate) fail(`duplicate connector "${connectorDuplicate}"`)
  const states = schema.connectorStates ?? []
  const stateDuplicate = findDuplicate(states.map(({ id }) => id))
  if (stateDuplicate) fail(`duplicate connector state "${stateDuplicate}"`)
  for (const state of states) {
    if (!isCategoryOrState(state.category)) {
      fail(`state "${state.id}" has the unknown category "${state.category}"`)
    }
  }
  const filters = schema.filters ?? []
  for (const filter of filters) {
    if (!filterIds.includes(filter.id)) {
      fail(`unknown filter "${filter.id}"`)
    }
  }
  const filterDuplicate = findDuplicate(filters.map(({ id }) => id))
  if (filterDuplicate) fail(`duplicate filter "${filterDuplicate}"`)
  if (filters.some(({ id }) => id === 'kind') && !schema.labels.kind) {
    fail('the "kind" filter needs labels.kind')
  }
  if (filters.some(({ id }) => id === 'connector') && connectors.length === 0) {
    fail('the "connector" filter needs connectors')
  }
  const sort = schema.sort
  if (sort) {
    if (sort.options.length === 0) fail('sort needs at least one option')
    const sortDuplicate = findDuplicate(sort.options.map(({ value }) => value))
    if (sortDuplicate) fail(`duplicate sort option "${sortDuplicate}"`)
    if (!sort.options.some(({ value }) => value === sort.default)) {
      fail(`sort.default "${sort.default}" is not an option`)
    }
  }
  const { groupBy } = schema
  if (groupBy) {
    const values = groupBy.options.map(({ value }) => value)
    const unknown = values.find((value) => !groupBys.includes(value))
    if (unknown) fail(`unknown grouping "${unknown}"`)
    const groupByDuplicate = findDuplicate(values)
    if (groupByDuplicate) fail(`duplicate grouping "${groupByDuplicate}"`)
    if (!values.includes(groupBy.default)) {
      fail(`groupBy.default "${groupBy.default}" is not an option`)
    }
    if (values.includes('kind') && !schema.labels.kind) {
      fail('the "kind" grouping needs labels.kind')
    }
  }
}

function isCategoryOrState(value: string): boolean {
  return (
    Object.hasOwn(domainStateCategory, value) ||
    Object.hasOwn(ptBRVocabularyLabels.status, value)
  )
}

function categoryOf(value: DomainState | StatusCategory): StatusCategory {
  return Object.hasOwn(domainStateCategory, value)
    ? domainStateCategory[value as DomainState]
    : (value as StatusCategory)
}

function vocabularyOf(locale: string) {
  return locale.toLowerCase().startsWith('pt')
    ? ptBRVocabularyLabels
    : enVocabularyLabels
}

/** Validates an activity schema and returns it, throwing on the first problem found. */
export function defineActivity<const D extends ActivityDefinition>(
  schema: D & { readonly sort?: { readonly default: SortValueOf<D> } },
): D
export function defineActivity(schema: ActivityDefinition): ActivityDefinition {
  validateDefinition(schema)
  return schema
}

/** Returns the starting value of a schema: no filter selected and the schema's default grouping and sort. */
export function defaultActivityValue<D extends ActivityDefinition>(
  schema: D,
): ActivityValue<D>
export function defaultActivityValue(
  schema: ActivityDefinition,
): ActivityValue {
  return {
    filters: {},
    ...(schema.groupBy ? { groupBy: schema.groupBy.default } : {}),
    ...(schema.sort ? { sort: schema.sort.default } : {}),
  }
}

/** Counts the selected filter values of every filter. */
export function countActiveActivityFilters<D extends ActivityDefinition>(
  value: ActivityValue<D>,
): number
export function countActiveActivityFilters(value: ActivityValue): number {
  const { actor, connector, kind } = value.filters
  return (actor?.length ?? 0) + (connector?.length ?? 0) + (kind?.length ?? 0)
}

/** Empties every filter and keeps the grouping and the sort. */
export function clearActivityFilters<D extends ActivityDefinition>(
  value: ActivityValue<D>,
): ActivityValue<D>
export function clearActivityFilters(value: ActivityValue): ActivityValue {
  return { ...value, filters: {} }
}

/**
 * Resolves the category and the label of a connector state from the schema, so the tone and the icon come from the vocabulary.
 * Without a `label` in the schema the label is the vocabulary text of the category, or of the domain state when the category is one, in the `locale` (`en-US` unless it starts with `en`).
 * An id the schema does not declare gives the neutral `todo` category and the id as label, so a bad entry never breaks the feed.
 */
export function resolveConnectorState<D extends ActivityDefinition>(
  schema: D,
  state: ConnectorStateIdOf<D>,
  locale?: string,
): ActivityResolvedState
export function resolveConnectorState(
  schema: ActivityDefinition,
  state: string,
  locale: string = defaultDateLocale,
): ActivityResolvedState {
  const definition = schema.connectorStates?.find(({ id }) => id === state)
  if (!definition) return { category: 'todo', label: state }
  const vocabulary = vocabularyOf(locale)
  const category = categoryOf(definition.category)
  const fallback = Object.hasOwn(domainStateCategory, definition.category)
    ? vocabulary.state[definition.category as DomainState]
    : vocabulary.status[category]
  return { category, label: definition.label ?? fallback }
}

/**
 * Lists the filters the schema declares, each with its options: the kinds from `labels.kind`, the connectors from the schema and the actors from `people`.
 * A filter with no option left, such as `actor` without people, is left out.
 */
export function resolveActivityFilters<D extends ActivityDefinition>(
  schema: D,
  context?: { readonly people?: readonly ActivityPerson[] },
): readonly ActivityFilterField[]
export function resolveActivityFilters(
  schema: ActivityDefinition,
  context: { readonly people?: readonly ActivityPerson[] } = {},
): readonly ActivityFilterField[] {
  const optionsOf = (id: ActivityFilterId): readonly ActivityFilterOption[] => {
    switch (id) {
      case 'kind':
        return activityKinds.map((kind) => ({
          label: schema.labels.kind?.[kind] ?? kind,
          value: kind,
        }))
      case 'connector':
        return (schema.connectors ?? []).map((connector) => ({
          icon: connector.icon,
          label: connector.label,
          value: connector.id,
        }))
      case 'actor':
        return (context.people ?? []).map((person) => ({
          label: person.label,
          value: person.id,
        }))
    }
  }
  return (schema.filters ?? []).flatMap((filter) => {
    const options = optionsOf(filter.id)
    return options.length === 0
      ? []
      : [
          {
            allLabel: filter.allLabel,
            icon: filter.icon,
            id: filter.id,
            label: filter.label,
            options,
          },
        ]
  })
}

/**
 * Splits entries into days, in the order received and without sorting: a new day opens whenever the calendar day in `timeZone` changes.
 * A day is `Yesterday`, `Today` or `Tomorrow` through the `locale`, or the full weekday and date for any other.
 * `now` is required so the result is a pure function of its input.
 * @throws When an entry has an `at` that is not a valid ISO 8601 instant.
 */
export function groupActivitiesByDay<E extends { readonly at: string }>(
  entries: readonly E[],
  options: ActivityGroupOptions,
): readonly ActivityDay<E>[] {
  const locale = options.locale ?? defaultDateLocale
  const timeZone = resolveTimeZone(options.timeZone)
  const days: {
    dayOffset: number
    entries: E[]
    key: string
    label: string
  }[] = []
  for (const entry of entries) {
    const instant = parseIsoDate(entry.at)
    if (!instant) {
      throw new Error(
        `groupActivitiesByDay: "${entry.at}" is not a valid ISO 8601 instant`,
      )
    }
    const key = calendarDateKey(toZonedDateTime(instant, timeZone).date)
    const last = days.at(-1)
    if (last?.key === key) {
      last.entries.push(entry)
      continue
    }
    const dayOffset = dayOffsetInTimeZone(options.now, instant, timeZone)
    days.push({
      dayOffset,
      entries: [entry],
      key,
      label: relativeDayOffsets.includes(dayOffset)
        ? formatRelativeDay(dayOffset, locale)
        : formatDate(instant, 'dayFull', { locale, timeZone }),
    })
  }
  return days
}

const isActivityKind = (value: string): value is ActivityKind =>
  activityKinds.some((kind) => kind === value)

/** Reads the values a filter menu reports, by filter id, into an `ActivityValue` filters object; empty lists and unknown kinds are dropped. */
export function readActivityFilters<D extends ActivityDefinition>(
  values: Readonly<Record<string, readonly string[]>>,
): ActivityFilterValues<D>
export function readActivityFilters(
  values: Readonly<Record<string, readonly string[]>>,
): ActivityFilterValues {
  const actor = values.actor ?? []
  const connector = values.connector ?? []
  const kind = (values.kind ?? []).filter(isActivityKind)
  return {
    ...(actor.length ? { actor } : {}),
    ...(connector.length ? { connector } : {}),
    ...(kind.length ? { kind } : {}),
  }
}

/** Gives the selected filter values by filter id, the shape a filter menu takes. */
export function activityFilterRecord<D extends ActivityDefinition>(
  value: ActivityValue<D>,
): Readonly<Record<string, readonly string[]>>
export function activityFilterRecord(
  value: ActivityValue,
): Readonly<Record<string, readonly string[]>> {
  const { actor, connector, kind } = value.filters
  return {
    ...(actor ? { actor } : {}),
    ...(connector ? { connector } : {}),
    ...(kind ? { kind } : {}),
  }
}

/** Returns the value with another sort; a sort the schema does not list leaves the value as it was. */
export function setActivitySort<D extends ActivityDefinition>(
  schema: D,
  value: ActivityValue<D>,
  sort: string,
): ActivityValue<D>
export function setActivitySort(
  schema: ActivityDefinition,
  value: ActivityValue,
  sort: string,
): ActivityValue {
  return schema.sort?.options.some((option) => option.value === sort)
    ? { ...value, sort }
    : value
}
