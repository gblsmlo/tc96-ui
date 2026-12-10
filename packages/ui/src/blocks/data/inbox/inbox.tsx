'use client'

import { CollectionView } from '@tc96/ui/patterns/collection-view/composition/collection-view/collection-view'
import type { CollectionViewInput } from '@tc96/ui/patterns/collection-view/core'
import type {
  CollectionViewParts,
  CollectionViewProps,
} from '@tc96/ui/patterns/collection-view/parts'
import type { ReactNode } from 'react'
import { inboxParts } from './inbox-parts'
import { inboxView } from './inbox-view'
import type { InboxPartsOptions } from './types'

export type InboxProps<D extends CollectionViewInput = typeof inboxView> = Omit<
  CollectionViewProps<D, InboxPartsOptions>,
  'definition' | 'parts'
> & {
  /** Overrides the default `inboxView` definition, typically produced with `extendCollectionView`. */
  definition?: D
  /** Overrides the default `inboxParts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionViewParts<NoInfer<D>, InboxPartsOptions>
  /** The last mark-as-read failed; shows the error notice in the footer. */
  markError?: boolean
}

/** A notification inbox built on `CollectionView`, using `inboxView` and `inboxParts` by default and showing the mark-as-read error notice in the footer when `markError` is set. Controlled: it never fetches, filters or marks entries. */
export function Inbox<const D extends CollectionViewInput = typeof inboxView>(
  props: InboxProps<D>,
): ReactNode {
  const { definition, markError, parts, slots, ...rest } =
    props as unknown as InboxProps<typeof inboxView>
  const activeDefinition = definition ?? inboxView
  const markErrorText =
    typeof activeDefinition.texts?.markError === 'string'
      ? activeDefinition.texts.markError
      : inboxView.texts.markError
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
  } as unknown as CollectionViewProps<typeof inboxView, InboxPartsOptions>
  return <CollectionView {...mounted} />
}
