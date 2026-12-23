import type { ListPage } from '../api/list.ts'

interface ListRules<T> {
  /** For each filter, the values a record answers to. */
  filters: Record<string, (record: T) => readonly string[]>
  groups?: Record<string, (record: T) => string>
  sorts: Record<string, (a: T, b: T) => number>
}

/** Filters, sorts and pages records the way the search params of the request ask. */
export function listPage<T>(
  records: readonly T[],
  request: Request,
  { filters, groups = {}, sorts }: ListRules<T>,
): ListPage<T> {
  const params = new URL(request.url).searchParams
  const kept = records.filter((record) =>
    Object.entries(filters).every(([filter, valuesOf]) => {
      const wanted = params.getAll(filter)
      return (
        wanted.length === 0 ||
        valuesOf(record).some((value) => wanted.includes(value))
      )
    }),
  )

  const [sort = '', direction] = (params.get('sort') ?? '').split(':')
  const compare = sorts[sort]
  if (compare)
    kept.sort((a, b) => compare(a, b) * (direction === 'desc' ? -1 : 1))
  const groupOf = groups[params.get('groupBy') ?? '']
  if (groupOf) kept.sort((a, b) => groupOf(a).localeCompare(groupOf(b)))

  const pageSize = Number(params.get('pageSize') ?? 20)
  const start = (Number(params.get('page') ?? 1) - 1) * pageSize
  return {
    pageCount: Math.max(1, Math.ceil(kept.length / pageSize)),
    records: kept.slice(start, start + pageSize),
    total: kept.length,
  }
}

/** Archived records are left out unless the `archived` param asks for them. */
export function byArchived<T extends { archived: boolean }>(
  records: readonly T[],
  request: Request,
): readonly T[] {
  const archived = new URL(request.url).searchParams.get('archived')
  if (archived === 'include') return records
  return records.filter((record) => record.archived === (archived === 'only'))
}
