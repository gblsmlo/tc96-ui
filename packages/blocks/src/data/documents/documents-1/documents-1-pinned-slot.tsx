'use client'

import type { CollectionSlotProps } from '@tc96/patterns/collection/parts'
import { DocumentsPinned } from '../shared/documents-pinned'
import type { DocumentsPartsOptions, DocumentsRecord } from '../shared/types'
import type { documents1Definition } from './documents-1-definition'

const noRecords: readonly DocumentsRecord[] = []

/** The `beforeRecords` slot of `documents1Parts`: the pinned strip from `options.pinnedRecords`, only in the Galeria layout and never during the first load; in the Tabela the pinned rows stay under the header instead. */
export function Documents1PinnedSlot({
  labels,
  options,
  pending,
  records,
  report,
  state,
  texts,
}: CollectionSlotProps<typeof documents1Definition, DocumentsPartsOptions>) {
  if (state.layout !== 'gallery' || (pending && records.length === 0))
    return null
  return (
    <DocumentsPinned
      labels={labels}
      records={options.pinnedRecords ?? noRecords}
      report={report}
      texts={texts}
    />
  )
}
