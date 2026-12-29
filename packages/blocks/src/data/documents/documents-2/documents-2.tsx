'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { documents2Definition } from './documents-2-definition'
import { documentsRowOf } from '../shared/documents-options'
import { documents2Parts } from './documents-2-parts'
import type { DocumentsPartsOptions, DocumentsRecord } from '../shared/types'

export type Documents2Props<
  D extends CollectionDefinition = typeof documents2Definition,
> = Omit<
  CollectionProps<D, DocumentsPartsOptions>,
  'definition' | 'parts' | 'records'
> & {
  /** Overrides the default `documents2Definition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `documents2Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, DocumentsPartsOptions>
  /** The page to show, already filtered, sorted and paginated; the block adds the fields `documentsRowOf` derives before rendering. */
  records: readonly DocumentsRecord[]
}

/** Notes, pages, weblinks and files as a Gallery built on `Collection`, using `documents2Definition` and `documents2Parts` by default, with the pinned cards first and in place while the others scroll, and no other layout to switch to. Controlled: it never uploads, filters, sorts or pages records; every gesture reaches `onStateChange` or `onAction`. */
export function Documents2<
  const D extends CollectionDefinition = typeof documents2Definition,
>(props: Documents2Props<D>): ReactNode {
  const { catalogs, definition, parts, records, ...rest } =
    props as unknown as Documents2Props<typeof documents2Definition>
  const activeDefinition = definition ?? documents2Definition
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
  const mounted = {
    ...rest,
    catalogs: groupCatalogs,
    definition: activeDefinition,
    parts: parts ?? documents2Parts,
    records: rows,
  } as unknown as CollectionProps<
    typeof documents2Definition,
    DocumentsPartsOptions
  >
  return <Collection {...mounted} />
}
