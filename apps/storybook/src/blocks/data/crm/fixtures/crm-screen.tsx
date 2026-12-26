import {
  type CollectionState,
  initialCollectionState,
} from '@tc96/patterns/collection/core'
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { type ComponentType, useState } from 'react'
import type { CrmAction, CrmPage, CrmQuery, CrmResource } from './crm-api.ts'

interface CrmScreenRecord {
  readonly archived: boolean
  readonly id: string
}

export interface CrmScreenProps<TRecord extends CrmScreenRecord> {
  readonly block: unknown
  readonly definition: Parameters<typeof initialCollectionState>[0]
  readonly onAction?: unknown
  readonly onStateChange?: unknown
  readonly resource: CrmResource<TRecord>
  /** Whether the block draws a search field. */
  readonly searchable?: boolean
  readonly [prop: string]: unknown
}

type Handler = ((...args: unknown[]) => void) | undefined

const requestJson = async (input: string, init?: RequestInit) => {
  const response = await fetch(input, init)
  if (!response.ok) throw new Error(`${input}: ${response.status}`)
  return response
}

const localTypes = new Set(['create', 'open', 'retry', 'savedView'])

/** A CRM block over the endpoints of a resource: the state of the block is the query, and each action a request that shows its result before the answer. */
export function CrmScreen<TRecord extends CrmScreenRecord>({
  block,
  definition,
  onAction,
  onStateChange,
  resource,
  searchable = false,
  ...rest
}: CrmScreenProps<TRecord>) {
  const Block = block as ComponentType<Record<string, unknown>>
  const client = useQueryClient()
  const [state, setState] = useState<CollectionState>(() =>
    initialCollectionState(definition),
  )
  const [search, setSearch] = useState('')
  const { filters, layout, page, pageSize, sort, view } = state
  const query: CrmQuery = {
    filters,
    page: layout === 'kanban' ? 1 : page,
    pageSize: layout === 'kanban' ? null : pageSize,
    search,
    sort,
    view,
  }
  const { data, isError, isPending, refetch } = useQuery({
    placeholderData: keepPreviousData,
    queryFn: async (): Promise<CrmPage<TRecord>> => {
      const params = new URLSearchParams({ query: JSON.stringify(query) })
      return (await requestJson(`${resource.path}?${params}`)).json()
    },
    queryKey: [resource.path, query],
  })
  const { mutate } = useMutation({
    mutationFn: (action: CrmAction) =>
      requestJson(`${resource.path}/actions`, {
        body: JSON.stringify(action),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      }),
    onMutate: async (action) => {
      await client.cancelQueries({ queryKey: [resource.path] })
      client.setQueriesData<CrmPage<TRecord>>(
        { queryKey: [resource.path] },
        (shown) =>
          shown && {
            ...shown,
            records: shown.records.map((record) =>
              resource.reduce(record, action),
            ),
          },
      )
    },
    onSettled: () => client.invalidateQueries({ queryKey: [resource.path] }),
  })

  return (
    <div className="h-[calc(100dvh-2rem)]">
      <Block
        {...rest}
        {...(searchable ? { search } : {})}
        counts={data?.counts}
        definition={definition}
        error={isError}
        onAction={(action: CrmAction) => {
          if (action.type === 'retry') void refetch()
          else if (action.event === 'search') {
            setSearch(String(action.payload))
            setState((current) => ({ ...current, page: 1 }))
          } else if (!localTypes.has(action.type)) mutate(action)
          ;(onAction as Handler)?.(action)
        }}
        onStateChange={(next: CollectionState, change: unknown) => {
          setState(next)
          ;(onStateChange as Handler)?.(next, change)
        }}
        pageCount={data?.pageCount}
        pending={isPending}
        records={data?.records ?? []}
        {...(data?.stageValues ? { stageValues: data.stageValues } : {})}
        state={state}
        total={data?.total}
      />
    </div>
  )
}
