'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import type { ReactNode } from 'react'
import { inbox1Definition } from './inbox-1-definition'
import { inbox1Parts } from './inbox-1-parts'
import type { InboxPartsOptions } from './types'

export type Inbox1Props<
  D extends CollectionDefinition = typeof inbox1Definition,
> = Omit<CollectionProps<D, InboxPartsOptions>, 'definition' | 'parts'> & {
  /** Overrides the default `inbox1Definition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `inbox1Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, InboxPartsOptions>
  /** The last mark-as-read failed; shows the error notice in the footer. */
  markError?: boolean
}

/** A notification inbox built on `Collection`, using `inbox1Definition` and `inbox1Parts` by default and showing the mark-as-read error notice in the footer when `markError` is set. Controlled: it never fetches, filters or marks entries. */
export function Inbox1<
  const D extends CollectionDefinition = typeof inbox1Definition,
>(props: Inbox1Props<D>): ReactNode {
  const { definition, markError, parts, slots, ...rest } =
    props as unknown as Inbox1Props<typeof inbox1Definition>
  const activeDefinition = definition ?? inbox1Definition
  const markErrorText =
    typeof activeDefinition.texts?.markError === 'string'
      ? activeDefinition.texts.markError
      : inbox1Definition.texts.markError
  const footer = markError ? (
    <>
      <p
        className="text-center text-destructive-foreground text-sm"
        role="alert"
      >
        {markErrorText}
      </p>
      {slots?.footer}
    </>
  ) : (
    slots?.footer
  )
  const mounted = {
    ...rest,
    definition: activeDefinition,
    parts: parts ?? inbox1Parts,
    slots: { ...slots, footer },
  } as unknown as CollectionProps<typeof inbox1Definition, InboxPartsOptions>
  return <Collection {...mounted} />
}
