export interface ListPage<T> {
  pageCount: number
  records: T[]
  total: number
}

/** The part of a collection's state that decides which records the server answers. */
export interface ListState {
  readonly filters: Readonly<
    Record<string, string | readonly string[] | undefined>
  >
  readonly groupBy: string | null
  readonly layout: string
  readonly page: number
  readonly pageSize: number | null
  readonly sort: { readonly id: string; readonly direction: string } | null
}

const boardPageSize = 100

export function listParams(state: ListState): URLSearchParams {
  const board = state.layout === 'kanban'
  const params = new URLSearchParams({
    page: String(board ? 1 : state.page),
    pageSize: String(board ? boardPageSize : (state.pageSize ?? 20)),
  })
  if (state.sort) params.set('sort', `${state.sort.id}:${state.sort.direction}`)
  if (state.groupBy && !board) params.set('groupBy', state.groupBy)
  for (const [filter, value] of Object.entries(state.filters))
    for (const choice of typeof value === 'string' ? [value] : (value ?? []))
      params.append(filter, choice)
  return params
}
