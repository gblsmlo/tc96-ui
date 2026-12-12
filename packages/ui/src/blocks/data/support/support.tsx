'use client'

import { Collection } from '@tc96/ui/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/ui/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/ui/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { supportRuleRowsOf } from './options'
import { supportParts } from './support-parts'
import type { supportRulesDefinition } from './support-rules-definition'
import type { supportTicketsDefinition } from './support-tickets-definition'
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
  D extends CollectionDefinition | undefined,
  K extends SupportContext,
> = D extends CollectionDefinition ? D : SupportViews[K]

type SupportContextProps<
  K extends SupportContext,
  D extends CollectionDefinition,
  TOptions,
  TRecord,
> = Omit<CollectionProps<D, TOptions>, 'definition' | 'parts' | 'records'> & {
  /** The screen: `tickets` is the ticket queue, `rules` the routing rules in evaluation order. */
  context: K
  /** Overrides the context's definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the context's parts map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, TOptions>
  /** The page to show, already filtered, sorted and paginated. */
  records: readonly TRecord[]
}

export type SupportTicketsProps<
  D extends CollectionDefinition = typeof supportTicketsDefinition,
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
}

export type SupportRulesProps<
  D extends CollectionDefinition = typeof supportRulesDefinition,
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
  D extends CollectionDefinition | undefined = undefined,
> =
  | SupportTicketsProps<SupportDefinitionOf<D, 'tickets'>>
  | SupportRulesProps<SupportDefinitionOf<D, 'rules'>>

const noOwners: readonly SupportPerson[] = []

function SupportTickets({
  catalogs,
  context,
  definition,
  owners = noOwners,
  parts,
  search,
  ...rest
}: SupportTicketsProps) {
  const base = parts ?? supportParts.tickets
  const mountedParts = useMemo(
    () => ({ ...base, options: { ...base.options, search } }),
    [base, search],
  )
  const ownerOptions = useMemo(
    () => owners.map(({ id, imageUrl, label }) => ({ id, imageUrl, label })),
    [owners],
  )
  return (
    <Collection
      key={context}
      {...rest}
      catalogs={{ ...catalogs, owners: ownerOptions }}
      definition={definition ?? supportViews.tickets}
      parts={mountedParts}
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
    <Collection
      key={context}
      {...rest}
      definition={definition ?? supportViews.rules}
      parts={mountedParts}
      records={rows}
    />
  )
}

/**
 * The one support block, built on `Collection` with one definition and one
 * parts map per `context`: `supportViews` and `supportParts`. `tickets` is the
 * ticket queue with its SLA, filters, saved views and selection actions;
 * `rules` the routing rules in evaluation order, reordered by drag or keyboard.
 * Changing `context` mounts the screen anew. Controlled: it never fetches,
 * filters, sorts, pages or reorders records; every gesture reaches
 * `onStateChange` or `onAction`. A row opens only when its record sets
 * `openable`.
 */
export function Support<
  const D extends CollectionDefinition | undefined = undefined,
>(props: SupportProps<D>): ReactNode {
  const loose = props as unknown as SupportProps
  switch (loose.context) {
    case 'rules':
      return <SupportRules {...loose} />
    case 'tickets':
      return <SupportTickets {...loose} />
  }
}
