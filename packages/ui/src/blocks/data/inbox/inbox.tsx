'use client'

import { Collection } from '@tc96/ui/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/ui/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/ui/patterns/collection/parts'
import type { ReactNode } from 'react'
import { inboxDefinition } from './inbox-definition'
import { inboxParts } from './inbox-parts'
import type { InboxPartsOptions } from './types'

export type InboxProps<
  D extends CollectionDefinition = typeof inboxDefinition,
> = Omit<CollectionProps<D, InboxPartsOptions>, 'definition' | 'parts'> & {
  /** Overrides the default `inboxDefinition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `inboxParts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, InboxPartsOptions>
  /** The last mark-as-read failed; shows the error notice in the footer. */
  markError?: boolean
}

/** A notification inbox built on `Collection`, using `inboxDefinition` and `inboxParts` by default and showing the mark-as-read error notice in the footer when `markError` is set. Controlled: it never fetches, filters or marks entries. */
export function Inbox<
  const D extends CollectionDefinition = typeof inboxDefinition,
>(props: InboxProps<D>): ReactNode {
  const { definition, markError, parts, slots, ...rest } =
    props as unknown as InboxProps<typeof inboxDefinition>
  const activeDefinition = definition ?? inboxDefinition
  const markErrorText =
    typeof activeDefinition.texts?.markError === 'string'
      ? activeDefinition.texts.markError
      : inboxDefinition.texts.markError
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
    parts: parts ?? inboxParts,
    slots: { ...slots, footer },
  } as unknown as CollectionProps<typeof inboxDefinition, InboxPartsOptions>
  return <Collection {...mounted} />
}
