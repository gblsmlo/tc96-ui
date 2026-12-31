'use client'

import { CollectionCaption } from '@tc96/patterns/collection/composition/collection-record/collection-caption'
import { CollectionGalleryCard } from '@tc96/patterns/collection/composition/collection-record/collection-gallery-card'
import { CollectionListRow } from '@tc96/patterns/collection/composition/collection-record/collection-list-row'
import type { CollectionRecordRenderer } from '@tc96/patterns/collection/parts'
import { Text } from '@tc96/primitives/text'
import {
  DocumentsCreatedByCell,
  DocumentsSharedMark,
  DocumentsTypeIcon,
  DocumentsUploadState,
  documentsUploadOf,
} from './documents-cells'
import type { documentsDefinition } from './documents-definition'
import type { DocumentsPartsOptions, DocumentsRecord } from './types'

const detailOf = (record: DocumentsRecord): string | null | undefined => {
  if (record.kind === 'file') return record.size
  if (record.kind === 'link') return record.site ?? record.url
  return record.excerpt
}

/** Renders a `Documents1` record as a gallery card: the preview, the shared mark and the caption under the name, and the creator or the upload state at the foot. */
export const DocumentsCard: CollectionRecordRenderer<
  typeof documentsDefinition,
  DocumentsPartsOptions
> = (props) => {
  const { record, texts } = props
  const detail = detailOf(record)
  return (
    <CollectionGalleryCard
      {...props}
      caption={
        <span className="flex min-w-0 items-center gap-1">
          <DocumentsSharedMark record={record} texts={texts} />
          <Text foreground="inherit" size="sm" truncate>
            <CollectionCaption
              parts={[
                ...(detail ? [detail] : []),
                ...(record.linkedTo ? [record.linkedTo] : []),
              ]}
            />
          </Text>
        </span>
      }
      footer={
        documentsUploadOf(record) === null ? (
          <DocumentsCreatedByCell {...props} />
        ) : (
          <DocumentsUploadState record={record} texts={texts} />
        )
      }
      media={
        <div
          className="relative flex aspect-video shrink-0 items-center justify-center overflow-hidden bg-muted"
          data-slot="documents-preview"
        >
          {(record.kind === 'file' || record.kind === 'link') &&
          record.previewUrl ? (
            <img
              alt=""
              className="size-full object-cover"
              loading="lazy"
              src={record.previewUrl}
            />
          ) : (
            <DocumentsTypeIcon size="xl" type={record.type} />
          )}
        </div>
      }
    />
  )
}

/** Renders a pinned document of the gallery as a list row, with the icon of its type. */
export const DocumentsRow: CollectionRecordRenderer<
  typeof documentsDefinition,
  DocumentsPartsOptions
> = (props) => (
  <CollectionListRow
    {...props}
    leading={<DocumentsTypeIcon size="xs" type={props.record.type} />}
  />
)
