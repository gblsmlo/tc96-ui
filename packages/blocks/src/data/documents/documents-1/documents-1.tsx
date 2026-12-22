'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { cn } from '@tc96/utils'
import { type ReactNode, useMemo } from 'react'
import { documents1Definition } from './documents-1-definition'
import { documentsRowOf } from '../shared/documents-options'
import { documents1Parts } from './documents-1-parts'
import type { DocumentsPartsOptions, DocumentsRecord } from '../shared/types'

export type Documents1Props<
  D extends CollectionDefinition = typeof documents1Definition,
> = Omit<
  CollectionProps<D, DocumentsPartsOptions>,
  'definition' | 'parts' | 'records'
> & {
  /** Overrides the default `documents1Definition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `documents1Parts` map, typically produced with `defineCollectionParts`; its `beforeRecords` slot draws the pinned strip. */
  parts?: CollectionParts<NoInfer<D>, DocumentsPartsOptions>
  /** The page to show, already filtered, sorted and paginated; the block adds the fields `documentsRowOf` derives before rendering. */
  records: readonly DocumentsRecord[]
  /** The pinned records of the strip above the Galeria cards, whatever the page shows; the strip hides in the Tabela, while the first load runs and after an error. */
  pinnedRecords?: readonly DocumentsRecord[]
}

const noRecords: readonly DocumentsRecord[] = []

/** Notes, pages, weblinks and files built on `Collection`, using `documents1Definition` and `documents1Parts` by default. The Tabela selects rows, runs every action from the selection bar and keeps the pinned rows under its header; the Galeria shows the strip of `pinnedRecords` above the cards. Controlled: it never uploads, filters, sorts or pages records; every gesture reaches `onStateChange` or `onAction`. */
export function Documents1<
  const D extends CollectionDefinition = typeof documents1Definition,
>(props: Documents1Props<D>): ReactNode {
  const {
    catalogs,
    className,
    definition,
    error,
    parts,
    pinnedRecords = noRecords,
    records,
    ...rest
  } = props as unknown as Documents1Props<typeof documents1Definition>
  const activeDefinition = definition ?? documents1Definition
  const { texts } = activeDefinition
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
  const activeParts = parts ?? documents1Parts
  const partsWithPinned = useMemo(
    () => ({
      ...activeParts,
      options: {
        ...activeParts.options,
        pinnedRecords: error ? noRecords : pinnedRecords,
      },
    }),
    [activeParts, error, pinnedRecords],
  )
  const mounted = {
    ...rest,
    catalogs: groupCatalogs,
    className: cn('lg:[&_[data-slot=gallery-view]]:grid-cols-4', className),
    definition: activeDefinition,
    error,
    parts: partsWithPinned,
    records: rows,
  } as unknown as CollectionProps<
    typeof documents1Definition,
    DocumentsPartsOptions
  >
  return <Collection {...mounted} />
}
