import type { CollectionDefinition } from '@tc96/patterns/collection/core'

type Fields = Readonly<Record<string, unknown>>

interface CollectionQuery {
  readonly filters: object
  readonly groupBy: string | null
  readonly layout: string
  readonly page: number
  readonly pageSize?: number | null
  readonly sort: {
    readonly direction: 'asc' | 'desc'
    readonly id: string
  } | null
  readonly view: string | null
}

export interface CollectionRules<TRecord> {
  readonly definition: CollectionDefinition
  /** The field behind a filter, a sort, a grouping or an action, when it is not the id. */
  readonly fields?: Readonly<
    Record<string, string | ((record: TRecord) => unknown)>
  >
  /** The ids of a grouping in order, when its options come from a catalog. */
  readonly groups?: Readonly<Record<string, readonly string[]>>
  readonly inView?: (record: TRecord, view: string) => boolean
  readonly search?: string
}

const isSet = (value: unknown) =>
  value !== null &&
  value !== undefined &&
  !(Array.isArray(value) && value.length === 0)

const isArchived = (record: object) => (record as Fields).archived === true

function fieldOf<TRecord>(
  { definition, fields }: CollectionRules<TRecord>,
  id: string,
) {
  return fields?.[id] ?? definition.groupings?.[id]?.field ?? id
}

function read<TRecord extends object>(
  rules: CollectionRules<TRecord>,
  record: TRecord,
  id: string,
) {
  const field = fieldOf(rules, id)
  return typeof field === 'string' ? (record as Fields)[field] : field(record)
}

/** The place of a value in the options of its filter or grouping, so a status sorts by its order. */
function rank<TRecord extends object>(
  rules: CollectionRules<TRecord>,
  record: TRecord,
  id: string,
) {
  const value = read(rules, record, id)
  const { filters, groupings } = rules.definition
  const options =
    rules.groups?.[id] ?? groupings?.[id]?.options ?? filters?.[id]?.options
  return Array.isArray(options) && isSet(value)
    ? options.indexOf(String(value))
    : value
}

/** An empty value goes last in both directions. */
function compare(a: unknown, b: unknown, direction: 'asc' | 'desc' = 'asc') {
  if (!isSet(a) || !isSet(b)) return Number(!isSet(a)) - Number(!isSet(b))
  const order =
    typeof a === 'string' && typeof b === 'string'
      ? a.localeCompare(b, 'pt-BR')
      : Number(a) - Number(b)
  return direction === 'asc' ? order : -order
}

/** What the app does with the state of the collection, which never filters, sorts or paginates. */
export function pageOfRecords<TRecord extends object>(
  records: readonly TRecord[],
  state: CollectionQuery,
  rules: CollectionRules<TRecord>,
) {
  const { groupBy, layout, sort, view } = state
  const { favorite, label, pin } = rules.definition.record
  const archived = (state.filters as Fields).archived
  const passes = (record: TRecord, filter: string, value: unknown) => {
    if (filter === 'archived')
      return !isSet(value) || value === 'include' || isArchived(record)
    const wanted = [value].flat()
    const own = [read(rules, record, filter) ?? 'none'].flat()
    return !isSet(value) || own.some((item) => wanted.includes(String(item)))
  }
  const found = records.filter(
    (record) =>
      (isSet(archived) || !isArchived(record)) &&
      !(view === 'favorite' && favorite
        ? !(record as Fields)[favorite.field]
        : view !== null && rules.inView?.(record, view) === false) &&
      String((record as Fields)[label])
        .toLocaleLowerCase('pt-BR')
        .includes((rules.search ?? '').trim().toLocaleLowerCase('pt-BR')) &&
      Object.entries(state.filters).every(([filter, value]) =>
        passes(record, filter, value),
      ),
  )
  const pinned = (record: TRecord) =>
    Number(pin !== undefined && (record as Fields)[pin.field] === true)
  found.sort(
    (a, b) =>
      (groupBy && compare(rank(rules, a, groupBy), rank(rules, b, groupBy))) ||
      pinned(b) - pinned(a) ||
      (sort
        ? compare(
            rank(rules, a, sort.id),
            rank(rules, b, sort.id),
            sort.direction,
          )
        : 0),
  )
  const whole =
    layout === 'kanban' || layout === 'calendar' || state.pageSize === null
  const size = whole ? Math.max(1, found.length) : (state.pageSize ?? 20)
  const pageCount = Math.max(1, Math.ceil(found.length / size))
  const page = Math.min(state.page, pageCount)
  return {
    page,
    pageCount,
    records: found.slice((page - 1) * size, page * size),
    total: found.length,
  }
}

interface CollectionChange {
  readonly action?: string
  readonly choice?: string
  readonly field?: string
  readonly groupBy?: string
  readonly id?: string
  readonly ids?: readonly string[]
  readonly to?: string | null
  readonly type: string
  readonly value?: unknown
}

/** What the app does with an action of the collection, which never changes a record. */
export function applyRecordsAction<TRecord extends { readonly id: string }>(
  records: readonly TRecord[],
  sent: object,
  rules: CollectionRules<TRecord>,
): readonly TRecord[] {
  const { action, choice, field, groupBy, id, ids, to, type, value } =
    sent as CollectionChange
  const { favorite, pin, subRecords } = rules.definition.record
  const children = subRecords?.field ?? 'subtasks'
  const change = (
    list: readonly TRecord[],
    named: readonly string[],
    next: (record: Fields) => Fields,
  ): readonly TRecord[] =>
    list.map((record) => {
      const changed = named.includes(record.id)
        ? { ...record, ...next(record as Fields) }
        : record
      const nested = (changed as Fields)[children]
      return Array.isArray(nested)
        ? { ...changed, [children]: change(nested, named, next) }
        : changed
    })
  const chosen =
    (target: string, option: string | null | undefined) => (record: Fields) => {
      const own = fieldOf(rules, target)
      const key = typeof own === 'string' ? own : target
      const picked = option === 'none' ? null : (option ?? null)
      return {
        [key]: Array.isArray(record[key]) ? [picked].filter(isSet) : picked,
      }
    }

  if (type === 'edit' && id && field)
    return change(records, [id], () => ({ [field]: value }))
  if (type === 'move' && id && groupBy)
    return change(records, [id], chosen(groupBy, to))
  if (type !== 'run' || !action || !ids) return records
  if (choice !== undefined) return change(records, ids, chosen(action, choice))
  if (action === 'delete')
    return records.filter((record) => !ids.includes(record.id))
  if (action === 'archive' || action === 'unarchive')
    return change(records, ids, () => ({ archived: action === 'archive' }))
  const mark = { favorite, pin, unfavorite: favorite, unpin: pin }[action]
  return mark
    ? change(records, ids, () => ({ [mark.field]: !action.startsWith('un') }))
    : records
}
