import type {
  CollectionChange,
  CollectionState,
} from '@tc96/patterns/collection/core'
import { ToastProvider, toastManager } from '@tc96/primitives/toast'
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { type ComponentType, type ReactNode, useState } from 'react'
import {
  type CollectionPage,
  type CollectionQuery,
  type CollectionRecord,
  type CollectionResource,
  type CollectionScreenAction,
  reduceRecords,
} from './collection-resource.ts'
import {
  isStorageAction,
  useCollectionViewActions,
} from './collection-view-dialogs.tsx'
import { useCollectionStorage } from './use-collection-storage.ts'

class Refusal extends Error {}

const request = async (input: string, init?: RequestInit) => {
  const response = await fetch(input, init)
  if (response.status === 409)
    throw new Refusal(((await response.json()) as { refusal: string }).refusal)
  if (!response.ok) throw new Error(`${input}: ${response.status}`)
  return response
}

const localTypes = new Set(['create', 'open', 'retry'])

const isLocal = <TRecord extends CollectionRecord>(
  { events }: CollectionResource<TRecord>,
  { action, event, type }: CollectionScreenAction,
) =>
  localTypes.has(type) ||
  (type === 'run' && action === 'open') ||
  (type === 'event' && !events?.includes(event ?? ''))

const wholeLayouts = new Set(['calendar', 'kanban'])

export interface CollectionScreenOptions {
  /** The records open on the first visit. */
  readonly expandedIds?: readonly string[]
  readonly params?: CollectionQuery['params']
}

/** A collection over the endpoints of a resource: its stored state is the query, and each action a request that shows its result before the answer. */
export function useCollectionScreen<TRecord extends CollectionRecord>(
  resource: CollectionResource<TRecord>,
  { expandedIds, params }: CollectionScreenOptions = {},
) {
  const { definition, path } = resource
  const client = useQueryClient()
  const storage = useCollectionStorage(definition, expandedIds)
  const views = useCollectionViewActions(storage)
  const [search, setSearch] = useState('')
  const { state } = storage
  const { filters, groupBy, layout, page, pageSize, sort, view } = state
  const whole = wholeLayouts.has(layout)
  const { favorite, ...layoutFilters } = filters
  const query: CollectionQuery = {
    // The favorites filter is offered in every layout, also where the others hide.
    filters:
      definition.filterLayouts?.includes(layout) === false
        ? { favorite }
        : { favorite, ...layoutFilters },
    groupBy: whole ? null : groupBy,
    page: whole ? 1 : page,
    pageSize: whole ? null : pageSize,
    params,
    search,
    sort,
    view,
  }
  const { data, isError, isPending, refetch } = useQuery({
    enabled: !storage.pending,
    placeholderData: keepPreviousData,
    queryFn: async (): Promise<CollectionPage<TRecord>> => {
      const asked = new URLSearchParams({ query: JSON.stringify(query) })
      return (await request(`${path}?${asked}`)).json()
    },
    queryKey: [path, query],
  })
  const { mutateAsync } = useMutation({
    mutationFn: (action: CollectionScreenAction) =>
      request(`${path}/actions`, {
        body: JSON.stringify(action),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      }),
    onError: (error) =>
      toastManager.add({
        description:
          error instanceof Refusal ? error.message : 'Tente novamente.',
        title: 'Não foi possível salvar',
        type: 'error',
      }),
    onMutate: async (action) => {
      await client.cancelQueries({ queryKey: [path] })
      client.setQueriesData<CollectionPage<TRecord>>(
        { queryKey: [path] },
        (shown) =>
          shown && {
            ...shown,
            records: reduceRecords(resource, shown.records, action),
          },
      )
    },
    onSettled: () => client.invalidateQueries({ queryKey: [path] }),
  })

  /** Whether the server took the action. */
  const send = async (action: CollectionScreenAction) => {
    try {
      await mutateAsync(action)
      return true
    } catch {
      return false
    }
  }

  const onAction = (action: CollectionScreenAction) => {
    const { event, payload, type } = action
    if (type === 'retry') void refetch()
    else if (isStorageAction(action)) views.onAction(action)
    else if (event === 'search') {
      setSearch(String(payload))
      storage.setState({ ...state, page: 1 })
    } else if (event === 'collapseGroups')
      storage.setState({
        ...state,
        collapsedGroupIds: payload as readonly string[],
      } as CollectionState)
    else if (!isLocal(resource, action)) void send(action)
  }

  const blockProps = {
    definition,
    error: isError,
    onAction,
    onStateChange: storage.onStateChange,
    pageCount: data?.pageCount,
    pending: isPending,
    records: data?.records ?? [],
    state,
    total: data?.total,
    ...data?.props,
    ...(definition.events?.search && { search }),
    ...(definition.savePreference && {
      preferenceModified: storage.preferenceModified,
    }),
    ...(definition.views?.saved && {
      savedViewModified: storage.modified,
      savedViews: storage.views,
      savedViewsLoading: storage.viewsLoading,
      savedViewsPending: storage.saving,
    }),
  }

  return { blockProps, dialogs: views.dialogs, send }
}

export interface CollectionCreateDialog {
  readonly add: (record: CollectionRecord) => void
  readonly onOpenChange: (open: boolean) => void
  readonly open: boolean
}

export interface CollectionScreenProps<
  TRecord extends CollectionRecord,
> extends CollectionScreenOptions {
  readonly block: unknown
  /** The dialog the create action opens. */
  readonly create?: (dialog: CollectionCreateDialog) => ReactNode
  readonly onAction?: unknown
  readonly onStateChange?: unknown
  readonly resource: CollectionResource<TRecord>
  readonly [prop: string]: unknown
}

type Handler = ((...args: unknown[]) => void) | undefined

/** What a story gives a static block and the server answers here. */
const served = {
  counts: undefined,
  defaultState: undefined,
  pinnedRecords: undefined,
  savedViews: undefined,
}

/** A block over the endpoints of a resource. */
export function CollectionScreen<TRecord extends CollectionRecord>({
  block,
  create,
  expandedIds,
  onAction,
  onStateChange,
  params,
  resource,
  ...rest
}: CollectionScreenProps<TRecord>) {
  const Block = block as ComponentType<Record<string, unknown>>
  const [creating, setCreating] = useState(false)
  const { blockProps, dialogs, send } = useCollectionScreen(resource, {
    expandedIds,
    params,
  })

  return (
    <ToastProvider>
      <Block
        {...rest}
        {...served}
        {...blockProps}
        onAction={(action: CollectionScreenAction) => {
          blockProps.onAction(action)
          if (action.type === 'create') setCreating(true)
          ;(onAction as Handler)?.(action)
        }}
        onStateChange={(next: CollectionState, change: CollectionChange) => {
          blockProps.onStateChange(next, change)
          ;(onStateChange as Handler)?.(next, change)
        }}
      />
      {create?.({
        add: (record) => void send({ record, type: 'add' }),
        onOpenChange: setCreating,
        open: creating,
      })}
      {dialogs}
    </ToastProvider>
  )
}
