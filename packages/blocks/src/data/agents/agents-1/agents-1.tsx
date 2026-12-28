'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { agents1Definition } from './agents-1-definition'
import { agents1Parts } from './agents-1-parts'
import { agentRowOf } from './agents-catalogs'
import type { Agent } from './types'

export type Agents1Props<
  D extends CollectionDefinition = typeof agents1Definition,
> = Omit<CollectionProps<D>, 'definition' | 'parts' | 'records'> & {
  /** Overrides the default `agents1Definition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `agents1Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>>
  /** The page to show, already filtered, sorted and paginated. */
  records: readonly Agent[]
}

/** Every agent of the workspace as a Table built on `Collection` with `agents1Definition` and `agents1Parts` by default, for who administers them: status, runtime, model, owner, team, last run and success rate, with the filters by status, runtime, owner and team, New agent and the selection bar, which pauses and archives. The options of the last three filters come from `catalogs` (`agentCatalogsOf`). Controlled: it never fetches, filters, sorts or pages. A row opens only when its record sets `openable`. */
export function Agents1<
  const D extends CollectionDefinition = typeof agents1Definition,
>(props: Agents1Props<D>): ReactNode {
  const { definition, parts, records, ...rest } =
    props as unknown as Agents1Props<typeof agents1Definition>
  const rows = useMemo(() => records.map(agentRowOf), [records])
  return (
    <Collection
      {...rest}
      definition={definition ?? agents1Definition}
      parts={parts ?? agents1Parts}
      records={rows}
    />
  )
}
