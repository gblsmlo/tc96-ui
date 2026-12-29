import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionSettings,
  StoredCollectionView,
} from './collection-storage.ts'

/** The part of the state of a collection that chooses its records. */
export interface CollectionQuery {
  readonly filters: Readonly<Record<string, unknown>>
  /** Keeps the records of each group together, as a grouped table needs. */
  readonly groupBy: string | null
  readonly page: number
  /** `null` asks for every record, as a board does. */
  readonly pageSize: number | null
  /** What the screen asks for outside the state, such as the period of a calendar. */
  readonly params?: Readonly<Record<string, string>>
  readonly search: string
  readonly sort: {
    readonly direction: 'asc' | 'desc'
    readonly id: string
  } | null
  readonly view: string | null
}

export interface CollectionPage<TRecord> {
  readonly pageCount: number
  /** The other props of the block that come from the records, such as the counts. */
  readonly props?: Readonly<Record<string, unknown>>
  readonly records: readonly TRecord[]
  readonly total: number
}

export interface CollectionRecord {
  readonly id: string
}

export interface CollectionScreenAction {
  readonly action?: string
  readonly choice?: string
  readonly event?: string
  readonly field?: string
  readonly groupBy?: string
  readonly id?: string
  readonly ids?: readonly string[]
  readonly overId?: string
  readonly parentId?: string
  readonly payload?: unknown
  /** The record of an `add`, the action the create dialogs send. */
  readonly record?: CollectionRecord
  readonly title?: string
  readonly to?: string | null
  readonly type: string
  readonly value?: unknown
  readonly values?: Readonly<Record<string, unknown>>
}

type FieldOf<TRecord> = string | ((record: TRecord) => unknown)

/** What the mocked server knows about the records of one collection. */
export interface CollectionResource<TRecord extends CollectionRecord> {
  /** The ids of the views whose count goes with each page. */
  readonly countedViews?: readonly string[]
  readonly definition: CollectionDefinition
  /** The events that change a record; the others stay in the browser. */
  readonly events?: readonly string[]
  /** By id of a filter, sort, grouping or action, the field it reads and writes when it is not the id, nor the field of the grouping. */
  readonly fields?: Readonly<Record<string, FieldOf<TRecord>>>
  /** By grouping, the ids of its options in order, when the definition takes them from a catalog. */
  readonly groups?: Readonly<Record<string, readonly string[]>>
  /** Whether a record belongs on the screen before its filters. */
  readonly inView?: (record: TRecord, query: CollectionQuery) => boolean
  /** Whether a record passes one filter that is set; `undefined` compares the field. */
  readonly matches?: (
    record: TRecord,
    filter: string,
    value: unknown,
  ) => boolean | undefined
  readonly path: string
  /** What the person already had as preference on the first visit. */
  readonly preference?: Partial<CollectionSettings>
  readonly propsOf?: (
    records: readonly TRecord[],
    found: readonly TRecord[],
  ) => Record<string, unknown>
  readonly records: readonly TRecord[]
  /** The records after an action, or `undefined` for what every collection does with it. */
  readonly reduce?: (
    records: readonly TRecord[],
    action: CollectionScreenAction,
  ) => readonly TRecord[] | undefined
  /** Why the server refuses an action, or `null`. */
  readonly refusalOf?: (
    records: readonly TRecord[],
    action: CollectionScreenAction,
  ) => string | null
  readonly searchText?: (record: TRecord) => string
  readonly views?: readonly StoredCollectionView[]
}

type Fields = Readonly<Record<string, unknown>>

const isSet = (value: unknown) =>
  value !== null &&
  value !== undefined &&
  !(Array.isArray(value) && value.length === 0)

/** A filter with one or several values against the value of a record. */
const includesValue = (value: unknown, own: string | null) =>
  Array.isArray(value) ? value.includes(own) : value === own

/** Reads a field as its place in `order`, so a sort follows the scale and not the alphabet. */
export const rankOf =
  <TRecord>(field: keyof TRecord, order: readonly string[]) =>
  (record: TRecord) => {
    const index = order.indexOf(String(record[field]))
    return index === -1 ? order.length : index
  }

const fieldOf = <TRecord extends CollectionRecord>(
  { definition, fields }: CollectionResource<TRecord>,
  id: string,
): FieldOf<TRecord> => fields?.[id] ?? definition.groupings?.[id]?.field ?? id

const read = <TRecord extends CollectionRecord>(
  resource: CollectionResource<TRecord>,
  record: TRecord,
  id: string,
) => {
  const field = fieldOf(resource, id)
  return typeof field === 'string'
    ? (record as unknown as Fields)[field]
    : field(record)
}

const written = <TRecord extends CollectionRecord>(
  resource: CollectionResource<TRecord>,
  id: string,
) => {
  const field = fieldOf(resource, id)
  return typeof field === 'string' ? field : id
}

function matches<TRecord extends CollectionRecord>(
  resource: CollectionResource<TRecord>,
  record: TRecord,
  filter: string,
  value: unknown,
) {
  const known = resource.matches?.(record, filter, value)
  if (known !== undefined) return known
  if (filter === 'archived')
    return (
      value === 'include' || Boolean((record as unknown as Fields).archived)
    )
  const own = read(resource, record, filter)
  return Array.isArray(own)
    ? own.some((item) => includesValue(value, String(item)))
    : includesValue(value, isSet(own) ? String(own) : 'none')
}

const inView = <TRecord extends CollectionRecord>(
  resource: CollectionResource<TRecord>,
  record: TRecord,
  query: CollectionQuery,
) =>
  (!(record as unknown as Fields).archived || isSet(query.filters.archived)) &&
  (query.view === 'favorite'
    ? read(resource, record, 'favorite') === true
    : (resource.inView?.(record, query) ?? true))

/** The options a filter or a grouping declares, in order; empty when they come from a catalog. */
const declaredOptions = (
  { filters, groupings }: CollectionDefinition,
  id: string,
): readonly string[] => {
  const options = groupings?.[id]?.options ?? filters?.[id]?.options
  return Array.isArray(options) ? options : []
}

/** What a sort compares: the place of the value in the declared options, so a status follows its order and not the alphabet, or the value itself. */
function sortValue<TRecord extends CollectionRecord>(
  resource: CollectionResource<TRecord>,
  record: TRecord,
  sort: string,
) {
  const value = read(resource, record, sort)
  const index = declaredOptions(resource.definition, sort).indexOf(
    String(value),
  )
  return index === -1 ? value : index
}

function compare(a: unknown, b: unknown, direction: 'asc' | 'desc') {
  if (!isSet(a) || !isSet(b)) return Number(!isSet(a)) - Number(!isSet(b))
  const order =
    typeof a === 'string' && typeof b === 'string'
      ? a.localeCompare(b, 'pt-BR')
      : Number(a) - Number(b)
  return direction === 'asc' ? order : -order
}

function sortByGroup<TRecord extends CollectionRecord>(
  resource: CollectionResource<TRecord>,
  found: TRecord[],
  grouping: string,
) {
  const options =
    resource.groups?.[grouping] ??
    declaredOptions(resource.definition, grouping)
  const groupOf = (record: TRecord) =>
    String(read(resource, record, grouping) ?? 'none')
  const place = (group: string) => {
    const index = options.indexOf(group)
    return index === -1 ? options.length : index
  }
  found.sort((a, b) => {
    const [x, y] = [groupOf(a), groupOf(b)]
    return place(x) - place(y) || x.localeCompare(y)
  })
}

const countsOf = <TRecord extends CollectionRecord>(
  resource: CollectionResource<TRecord>,
  records: readonly TRecord[],
  query: CollectionQuery,
) =>
  resource.countedViews && {
    counts: Object.fromEntries(
      resource.countedViews.map((id) => [
        id,
        records.filter((record) =>
          inView(resource, record, {
            ...query,
            filters: {},
            view: id === 'all' ? null : id,
          }),
        ).length,
      ]),
    ),
  }

export function pageOf<TRecord extends CollectionRecord>(
  resource: CollectionResource<TRecord>,
  records: readonly TRecord[],
  query: CollectionQuery,
): CollectionPage<TRecord> {
  const { filters, groupBy, page, pageSize, search, sort } = query
  const { definition } = resource
  const { pin } = definition.record
  const wanted = search.trim().toLocaleLowerCase('pt-BR')
  const textOf =
    resource.searchText ??
    ((record: TRecord) =>
      String((record as unknown as Fields)[definition.record.label]))
  const found = records.filter(
    (record) =>
      inView(resource, record, query) &&
      textOf(record).toLocaleLowerCase('pt-BR').includes(wanted) &&
      Object.entries(filters).every(
        ([filter, value]) =>
          !isSet(value) || matches(resource, record, filter, value),
      ),
  )
  if (sort)
    found.sort((a, b) =>
      compare(
        sortValue(resource, a, sort.id),
        sortValue(resource, b, sort.id),
        sort.direction,
      ),
    )
  if (pin) {
    const isPinned = (record: TRecord) =>
      Number((record as unknown as Fields)[pin.field] === true)
    found.sort((a, b) => isPinned(b) - isPinned(a))
  }
  if (groupBy) sortByGroup(resource, found, groupBy)
  const size = pageSize ?? Math.max(1, found.length)
  const pageCount = Math.max(1, Math.ceil(found.length / size))
  const start = (Math.min(page, pageCount) - 1) * size
  return {
    pageCount,
    props: {
      ...countsOf(resource, records, query),
      ...resource.propsOf?.(records, found),
    },
    records: found.slice(start, start + size),
    total: found.length,
  }
}

function change<TRecord extends CollectionRecord>(
  records: readonly TRecord[],
  ids: readonly string[],
  children: string,
  patch: (record: TRecord) => TRecord | null,
): TRecord[] {
  return records.flatMap((record) => {
    const next = ids.includes(record.id) ? patch(record) : record
    if (next === null) return []
    const nested = (next as unknown as Fields)[children]
    return Array.isArray(nested)
      ? { ...next, [children]: change(nested, ids, children, patch) }
      : next
  })
}

const chosen = (own: unknown, choice: string | null | undefined) => {
  const value = choice === 'none' || choice === undefined ? null : choice
  if (!Array.isArray(own)) return value
  return value === null ? [] : [value]
}

/** The records after an action: the resource answers for what is its own, and the rest is what every collection does. */
export function reduceRecords<TRecord extends CollectionRecord>(
  resource: CollectionResource<TRecord>,
  records: readonly TRecord[],
  sent: CollectionScreenAction,
): readonly TRecord[] {
  const own = resource.reduce?.(records, sent)
  if (own) return own
  const { action, choice, field, groupBy, id = '', ids = [], to, type } = sent
  const { favorite, label, pin, subRecords } = resource.definition.record
  const children = subRecords?.field ?? 'subtasks'
  const patch = (
    named: readonly string[],
    fields: (record: Fields) => Fields | null,
  ) =>
    change(records, named, children, (record) => {
      const next = fields(record as unknown as Fields)
      return next && ({ ...record, ...next } as TRecord)
    })
  const choose = (named: readonly string[], target: string, value: unknown) =>
    patch(named, (record) => ({
      [target]: chosen(record[target], value as string | null | undefined),
    }))

  if (type === 'add' && sent.record) return [sent.record as TRecord, ...records]
  if (type === 'edit' && field)
    return patch([id], () => ({ [field]: sent.value }))
  if (type === 'move' && groupBy)
    return choose([id], written(resource, groupBy), to)
  if (type !== 'run' || !action) return records
  if (choice !== undefined)
    return choose(ids, written(resource, action), choice)
  const mark = { favorite, pin, unfavorite: favorite, unpin: pin }[action]
  if (mark)
    return patch(ids, () => ({ [mark.field]: !action.startsWith('un') }))
  switch (action) {
    case 'archive':
      return patch(ids, () => ({ archived: true }))
    case 'unarchive':
      return patch(ids, () => ({ archived: false }))
    case 'delete':
      return patch(ids, () => null)
    case 'duplicate':
      return records.flatMap((record) =>
        ids.includes(record.id)
          ? [
              record,
              {
                ...record,
                id: `${record.id}-${records.length}`,
                [label]: `${(record as unknown as Fields)[label]} (cópia)`,
              },
            ]
          : record,
      )
    default:
      return records
  }
}
