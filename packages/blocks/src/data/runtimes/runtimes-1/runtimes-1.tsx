'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { runtimes1Definition } from './runtimes-1-definition'
import { runtimes1Parts } from './runtimes-1-parts'

export type Runtimes1Props<
  D extends CollectionDefinition = typeof runtimes1Definition,
> = Omit<CollectionProps<D>, 'definition' | 'parts'> & {
  /** Overrides the default `runtimes1Definition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `runtimes1Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>>
}

/** The runtimes where agents execute as a Table built on `Collection` with `runtimes1Definition` and `runtimes1Parts` by default: name, kind, host, status, version, the agents bound to it, the running tasks against the concurrency and the last heartbeat, with the Status and Kind filters, the sorts, Add runtime and the row menu, which restarts a runtime (an online one, unless its record sets `restartable`) and removes any. Controlled: it never fetches, filters, sorts or pages. The kinds come from `catalogs.kinds`. A row opens only when its record sets `openable`. */
export function Runtimes1<
  const D extends CollectionDefinition = typeof runtimes1Definition,
>(props: Runtimes1Props<D>): ReactNode {
  const { definition, parts, records, ...rest } =
    props as unknown as Runtimes1Props<typeof runtimes1Definition>
  const rows = useMemo(
    () =>
      records.map((record) => ({
        ...record,
        openable: record.openable === true,
        restartable: record.restartable ?? record.status === 'online',
      })),
    [records],
  )
  return (
    <Collection
      {...rest}
      definition={definition ?? runtimes1Definition}
      parts={parts ?? runtimes1Parts}
      records={rows}
    />
  )
}
