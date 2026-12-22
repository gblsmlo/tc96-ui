'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { support1Definition } from './support-1-definition'
import { support1Parts } from './support-1-parts'
import type {
  SupportPerson,
  SupportTicket,
  SupportTicketsPartsOptions,
} from './types'

const noOwners: readonly SupportPerson[] = []

export type Support1Props<
  D extends CollectionDefinition = typeof support1Definition,
> = Omit<
  CollectionProps<D, SupportTicketsPartsOptions>,
  'definition' | 'parts' | 'records'
> & {
  /** Overrides the definition of the block, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the parts map of the block, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, SupportTicketsPartsOptions>
  /** The page to show, already filtered, sorted and paginated. A row opens only when its record sets `openable`. */
  records: readonly SupportTicket[]
  /** The search text; when set, the toolbar shows the search field, which reports the `search` event on every keystroke. */
  search?: string
  /** The people Atribuir responsável offers on the selected tickets. */
  owners?: readonly SupportPerson[]
}

/** Chamados: the ticket queue as a Tabela, with its SLA, the Fila and Status filters, the saved views, Atribuir responsável and Atualizar status on the selected tickets, and pagination. Controlled: it never fetches, filters, sorts or pages records; every gesture reaches `onStateChange` or `onAction`. */
export function Support1<
  const D extends CollectionDefinition = typeof support1Definition,
>(props: Support1Props<D>): ReactNode {
  const {
    catalogs,
    definition = support1Definition,
    owners = noOwners,
    parts = support1Parts,
    search,
    ...rest
  } = props as unknown as Support1Props
  const mountedParts = useMemo(
    () => ({ ...parts, options: { ...parts.options, search } }),
    [parts, search],
  )
  const ownerOptions = useMemo(
    () => owners.map(({ id, imageUrl, label }) => ({ id, imageUrl, label })),
    [owners],
  )
  return (
    <Collection
      {...rest}
      catalogs={{ ...catalogs, owners: ownerOptions }}
      definition={definition}
      parts={mountedParts}
    />
  )
}
