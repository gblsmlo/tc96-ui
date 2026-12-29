'use client'

import type { CollectionRecordRenderer } from '@tc96/patterns/collection/parts'
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@tc96/primitives/card'
import { DataCollectionCaption } from '../../shared/collection/data-collection-record-parts'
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

/** Renders a `Documents1` record as a gallery card: preview, title that opens it with its marks, row menu, caption and creator or upload state. */
export const DocumentsCard: CollectionRecordRenderer<
  typeof documentsDefinition,
  DocumentsPartsOptions
> = (props) => {
  const { marks, record, report, rowMenu, texts } = props
  const detail = detailOf(record)
  return (
    <Card
      className="h-full min-h-52 overflow-hidden"
      density="compact"
      render={<article aria-label={record.name} />}
    >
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
      <CardHeader className="gap-1">
        <CardTitle
          className="flex min-w-0 items-center gap-1.5 text-sm leading-5"
          render={(heading) => <h3 {...heading} />}
        >
          {record.settled ? (
            <button
              aria-label={texts.openRecord.replace('{label}', record.name)}
              className="min-w-0 truncate text-start outline-none after:absolute after:inset-0 after:rounded-[calc(var(--card-radius,var(--radius-lg))-1px)] focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
              onClick={() => report({ id: record.id, type: 'open' })}
              type="button"
            >
              {record.name}
            </button>
          ) : (
            <span className="min-w-0 truncate">{record.name}</span>
          )}
          {marks}
        </CardTitle>
        <CardDescription className="flex min-w-0 items-center gap-1 tabular-nums">
          <DocumentsSharedMark record={record} texts={texts} />
          <span className="truncate">
            <DataCollectionCaption
              parts={[
                ...(detail ? [detail] : []),
                ...(record.linkedTo ? [record.linkedTo] : []),
              ]}
            />
          </span>
        </CardDescription>
        {rowMenu === null ? null : (
          <CardAction className="relative z-10">{rowMenu}</CardAction>
        )}
      </CardHeader>
      <CardFooter className="mt-auto justify-between gap-3 pt-0">
        {documentsUploadOf(record) === null ? (
          <DocumentsCreatedByCell {...props} />
        ) : (
          <DocumentsUploadState record={record} texts={texts} />
        )}
      </CardFooter>
    </Card>
  )
}
