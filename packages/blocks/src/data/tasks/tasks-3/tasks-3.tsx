'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import type { ReactNode } from 'react'
import { tasks3Definition } from './tasks-3-definition'
import { tasks3Parts } from './tasks-3-parts'
import type { Tasks3PartsOptions } from './types'

export type Tasks3Props<
  D extends CollectionDefinition = typeof tasks3Definition,
> = Omit<CollectionProps<D, Tasks3PartsOptions>, 'definition' | 'parts'> & {
  /** Overrides the default `tasks3Definition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `tasks3Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, Tasks3PartsOptions>
}

/** The tasks with no one on them, each with the people who could take it, why and how busy they are; choosing one reports the `propose` event, so the person can still say no. Controlled: it never fetches, filters, sorts, pages or assigns. */
export function Tasks3<
  const D extends CollectionDefinition = typeof tasks3Definition,
>(props: Tasks3Props<D>): ReactNode {
  const { definition, parts, ...rest } = props as unknown as Tasks3Props<
    typeof tasks3Definition
  >
  return (
    <Collection
      {...rest}
      definition={definition ?? tasks3Definition}
      parts={parts ?? tasks3Parts}
    />
  )
}
