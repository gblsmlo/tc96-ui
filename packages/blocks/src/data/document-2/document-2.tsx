'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { cn } from '@tc96/utils'
import { type ReactNode, useMemo } from 'react'
import { documentsDefinition } from './documents-definition'
import { documentsRowOf } from './documents-options'
import { documentsParts } from './documents-parts'
import { DocumentsPinned } from './documents-pinned'
import type { DocumentsPartsOptions, DocumentsRecord } from './types'

export type Document2Props<
  D extends CollectionDefinition = typeof documentsDefinition,
> = Omit<
  CollectionProps<D, DocumentsPartsOptions>,
  'definition' | 'parts' | 'records'
> & {
  /** Overrides the default `documentsDefinition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `documentsParts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, DocumentsPartsOptions>
  /** The page to show, already filtered, sorted and paginated; the block adds the fields `documentsRowOf` derives before rendering. */
  records: readonly DocumentsRecord[]
  /** The pinned records of the strip above the collection, whatever the page shows; the strip hides while the first load runs and after an error. */
  pinnedRecords?: readonly DocumentsRecord[]
}

const noRecords: readonly DocumentsRecord[] = []

/** Notes, pages, weblinks and files as a Galeria built on `Collection`, using `documentsDefinition` and `documentsParts` by default, with the strip of `pinnedRecords` above the cards and no other layout to switch to. Controlled: it never uploads, filters, sorts or pages records; every gesture reaches `onStateChange` or `onAction`. */
export function Document2<
  const D extends CollectionDefinition = typeof documentsDefinition,
>(props: Document2Props<D>): ReactNode {
  const {
    catalogs,
    className,
    definition,
    error,
    onAction,
    parts,
    pending,
    pinnedRecords = noRecords,
    records,
    slots,
    ...rest
  } = props as unknown as Document2Props<typeof documentsDefinition>
  const activeDefinition = definition ?? documentsDefinition
  const { labels, texts } = activeDefinition
  const rows = useMemo(() => records.map(documentsRowOf), [records])
  const groupCatalogs = useMemo(
    () => ({
      pinnedGroups: [
        { id: 'true', label: texts.pinnedGroups.pinned },
        { id: 'false', label: texts.pinnedGroups.recent },
      ],
      ...catalogs,
    }),
    [catalogs, texts],
  )
  const pinned =
    error || (pending && records.length === 0) ? null : (
      <DocumentsPinned
        labels={labels}
        records={pinnedRecords}
        report={(action) => onAction?.(action)}
        texts={texts}
      />
    )
  const mounted = {
    ...rest,
    catalogs: groupCatalogs,
    className: cn('lg:[&_[data-slot=gallery-view]]:grid-cols-4', className),
    definition: activeDefinition,
    error,
    onAction,
    parts: parts ?? documentsParts,
    pending,
    records: rows,
    slots: {
      ...slots,
      beforeRecords: (
        <>
          {pinned}
          {slots?.beforeRecords}
        </>
      ),
    },
  } as unknown as CollectionProps<
    typeof documentsDefinition,
    DocumentsPartsOptions
  >
  return <Collection {...mounted} />
}
