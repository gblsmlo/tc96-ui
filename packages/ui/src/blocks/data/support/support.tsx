'use client'

import { CollectionView } from '@tc96/ui/patterns/collection-view/composition/collection-view/collection-view'
import {
  type CollectionViewChangeOf,
  type CollectionViewInput,
  initialCollectionViewState,
  nextCollectionViewState,
} from '@tc96/ui/patterns/collection-view/core'
import type {
  CollectionViewParts,
  CollectionViewProps,
} from '@tc96/ui/patterns/collection-view/parts'
import { type ReactNode, useMemo, useRef, useState } from 'react'
import { defaultSupportPageSizeOptions, supportRuleRowsOf } from './options'
import { supportParts } from './support-parts'
import type { supportRulesView } from './support-rules-view'
import type { supportTicketsView } from './support-tickets-view'
import { supportViews } from './support-views'
import type {
  SupportPerson,
  SupportRule,
  SupportRulesPartsOptions,
  SupportTicket,
  SupportTicketsPartsOptions,
} from './types'

type SupportViews = typeof supportViews

type SupportContext = keyof SupportViews

type SupportDefinitionOf<
  D extends CollectionViewInput | undefined,
  K extends SupportContext,
> = D extends CollectionViewInput ? D : SupportViews[K]

type SupportContextProps<
  K extends SupportContext,
  D extends CollectionViewInput,
  TOptions,
  TRecord,
> = Omit<
  CollectionViewProps<D, TOptions>,
  'definition' | 'parts' | 'records'
> & {
  /** The screen: `tickets` is the ticket queue, `rules` the routing rules in evaluation order. */
  context: K
  /** Overrides the context's definition, typically produced with `extendCollectionView`. */
  definition?: D
  /** Overrides the context's parts map, typically produced with `defineCollectionParts`. */
  parts?: CollectionViewParts<NoInfer<D>, TOptions>
  /** The page to show, already filtered, sorted and paginated. */
  records: readonly TRecord[]
}

export type SupportTicketsProps<
  D extends CollectionViewInput = typeof supportTicketsView,
> = SupportContextProps<
  'tickets',
  D,
  SupportTicketsPartsOptions,
  SupportTicket
> & {
  /** The search text; when set, the toolbar shows the search field, which reports the `search` event on every keystroke. */
  search?: string
  /** The people Atribuir responsável offers on the selected tickets. */
  owners?: readonly SupportPerson[]
  /** The page sizes Linhas por página offers; a pick reports the `pageSize` event. */
  pageSizeOptions?: readonly number[]
}

export type SupportRulesProps<
  D extends CollectionViewInput = typeof supportRulesView,
> = Omit<
  SupportContextProps<'rules', D, SupportRulesPartsOptions, SupportRule>,
  'records'
> & {
  /** The rules in evaluation order; the position column is the index plus one. A drop or a keyboard move reports `reorder`: move the rule and pass the new array. */
  records: readonly SupportRule[]
  /** Whether the order differs from the saved one; when set, the toolbar shows Restaurar ordem, enabled only when `true`, which reports the `resetOrder` event. */
  orderChanged?: boolean
}

export type SupportProps<
  D extends CollectionViewInput | undefined = undefined,
> =
  | SupportTicketsProps<SupportDefinitionOf<D, 'tickets'>>
  | SupportRulesProps<SupportDefinitionOf<D, 'rules'>>

const noOwners: readonly SupportPerson[] = []

type TicketsChange = CollectionViewChangeOf<typeof supportTicketsView>

// The pagination row is a footer slot, which reports actions only; holding the state here lets its page buttons report a `page` change.
function useTicketsState({
  defaultState,
  definition,
  onStateChange,
  state,
}: Pick<SupportTicketsProps, 'defaultState' | 'onStateChange' | 'state'> & {
  definition: typeof supportTicketsView
}) {
  const [stored, setStored] = useState(() => ({
    ...initialCollectionViewState(definition),
    ...defaultState,
  }))
  const current = state ?? stored
  const latest = useRef(current)
  latest.current = current
  const apply = (change: TicketsChange) => {
    const previous = latest.current
    const next = nextCollectionViewState(definition, previous, change)
    if (next === previous) return
    if (state === undefined) {
      latest.current = next
      setStored(next)
    }
    onStateChange?.(next, change)
  }
  return { apply, state: current }
}

function SupportTickets({
  catalogs,
  context,
  defaultState,
  definition,
  onStateChange,
  owners = noOwners,
  pageCount,
  pageSize,
  pageSizeOptions = defaultSupportPageSizeOptions,
  parts,
  search,
  state,
  total,
  ...rest
}: SupportTicketsProps) {
  const activeDefinition = definition ?? supportViews.tickets
  const held = useTicketsState({
    defaultState,
    definition: activeDefinition,
    onStateChange,
    state,
  })
  const base = parts ?? supportParts.tickets
  const pagination =
    pageCount === undefined
      ? undefined
      : {
          onPageChange: (page: number) => held.apply({ page, type: 'page' }),
          pageCount,
          pageSize: pageSize ?? pageSizeOptions[0] ?? 10,
          pageSizeOptions,
          total,
        }
  const ownerOptions = useMemo(
    () => owners.map(({ id, imageUrl, label }) => ({ id, imageUrl, label })),
    [owners],
  )
  return (
    <CollectionView
      key={context}
      {...rest}
      catalogs={{ ...catalogs, owners: ownerOptions }}
      definition={activeDefinition}
      onStateChange={(_, change) => held.apply(change)}
      parts={{ ...base, options: { ...base.options, pagination, search } }}
      state={held.state}
    />
  )
}

function SupportRules({
  context,
  definition,
  orderChanged,
  parts,
  records,
  ...rest
}: SupportRulesProps) {
  const base = parts ?? supportParts.rules
  const rows = useMemo(() => supportRuleRowsOf(records), [records])
  const mountedParts = useMemo(
    () => ({ ...base, options: { ...base.options, orderChanged } }),
    [base, orderChanged],
  )
  return (
    <CollectionView
      key={context}
      {...rest}
      definition={definition ?? supportViews.rules}
      parts={mountedParts}
      records={rows}
    />
  )
}

/**
 * The one support block, built on `CollectionView` with one definition and one
 * parts map per `context`: `supportViews` and `supportParts`. `tickets` is the
 * ticket queue with its SLA, filters, saved views and selection actions;
 * `rules` the routing rules in evaluation order, reordered by drag or keyboard.
 * Changing `context` mounts the screen anew. Controlled: it never fetches,
 * filters, sorts, pages or reorders records; every gesture reaches
 * `onStateChange` or `onAction`. A row opens only when its record sets
 * `openable`.
 */
export function Support<
  const D extends CollectionViewInput | undefined = undefined,
>(props: SupportProps<D>): ReactNode {
  const loose = props as unknown as SupportProps
  switch (loose.context) {
    case 'rules':
      return <SupportRules {...loose} />
    case 'tickets':
      return <SupportTickets {...loose} />
  }
}
