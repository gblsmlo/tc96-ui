'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { modules1Definition } from './modules-1-definition'
import { modules1Parts } from './modules-1-parts'
import type { ModulePartsOptions } from './types'

export type Modules1Props<
  D extends CollectionDefinition = typeof modules1Definition,
> = Omit<CollectionProps<D, ModulePartsOptions>, 'definition' | 'parts'> & {
  /** Overrides the default `modules1Definition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `modules1Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, ModulePartsOptions>
  /** The search text; when set, the toolbar shows the search field, which reports the `search` event on submit and when emptied. */
  search?: string
}

/** The modules of a product as a Table built on `Collection` with `modules1Definition` and `modules1Parts` by default: name with owner and address, progress by tasks, delivery window and status, with the search, the Status filter, Add module and the row menu, which also adds and removes a favorite. Controlled: it never fetches, filters, sorts or pages. A row opens only when its record sets `openable`. */
export function Modules1<
  const D extends CollectionDefinition = typeof modules1Definition,
>(props: Modules1Props<D>): ReactNode {
  const { definition, parts, records, search, ...rest } =
    props as unknown as Modules1Props<typeof modules1Definition>
  const base = parts ?? modules1Parts
  const mountedParts = useMemo(
    () => ({ ...base, options: { ...base.options, search } }),
    [base, search],
  )
  const rows = useMemo(
    () =>
      records.map((record) => ({
        ...record,
        favorite: record.favorite === true,
        openable: record.openable === true,
      })),
    [records],
  )
  return (
    <Collection
      {...rest}
      definition={definition ?? modules1Definition}
      parts={mountedParts}
      records={rows}
    />
  )
}
