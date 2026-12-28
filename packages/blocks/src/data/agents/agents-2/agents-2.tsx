'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import type { ReactNode } from 'react'
import { agents2Definition } from './agents-2-definition'
import { agents2Parts } from './agents-2-parts'

export type Agents2Props<
  D extends CollectionDefinition = typeof agents2Definition,
> = Omit<CollectionProps<D>, 'definition' | 'parts'> & {
  /** Overrides the default `agents2Definition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `agents2Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>>
}

/** The agents one person can talk to as a Gallery built on `Collection` with `agents2Definition` and `agents2Parts` by default: those the person created and those shared with them, one view each. Every card has a pin, which reports the `pin` event, and a button that reports the `startConversation` event with the id of the agent, both through `onAction`. Controlled: it never fetches, filters, sorts or pages, and the consumer decides whether the pinned agents come first. */
export function Agents2<
  const D extends CollectionDefinition = typeof agents2Definition,
>(props: Agents2Props<D>): ReactNode {
  const { definition, parts, ...rest } = props as unknown as Agents2Props<
    typeof agents2Definition
  >
  return (
    <Collection
      {...rest}
      definition={definition ?? agents2Definition}
      parts={parts ?? agents2Parts}
    />
  )
}
