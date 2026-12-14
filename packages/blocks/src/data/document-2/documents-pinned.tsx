'use client'

import { PushPinSlashIcon } from '@phosphor-icons/react'
import type { CollectionAction } from '@tc96/patterns/collection/core'
import { Button } from '@tc96/primitives/button'
import { Card, CardDescription, CardTitle } from '@tc96/primitives/card'
import { useId } from 'react'
import { DataCollectionCaption } from '../shared/collection/data-collection-record-parts'
import {
  type DocumentsLabels,
  DocumentsSharedMark,
  type DocumentsTexts,
  DocumentsTypeIcon,
  documentsSizeOf,
} from './documents-cells'
import type { documentsDefinition } from './documents-definition'
import { documentsRowOf } from './documents-options'
import type { DocumentsRecord } from './types'

export interface DocumentsPinnedProps {
  /** The pinned records, in display order; the strip renders nothing without one. */
  records: readonly DocumentsRecord[]
  /** Receives `open` from a title and `run` `unpin` with the one id from the unpin button. */
  report: (action: CollectionAction<typeof documentsDefinition>) => void
  /** The labels of `documentsDefinition`, or of the definition extended from it. */
  labels: Pick<DocumentsLabels, 'options'>
  /** The texts of `documentsDefinition`, or of the definition extended from it. */
  texts: Pick<
    DocumentsTexts,
    'access' | 'openRecord' | 'pinnedGroups' | 'unpinRecord'
  >
}

/** The strip of pinned `Document2` records shown above the collection, through the `beforeRecords` slot. It never pins or opens anything itself. */
export function DocumentsPinned({
  labels,
  records,
  report,
  texts,
}: Readonly<DocumentsPinnedProps>) {
  const headingId = useId()
  if (records.length === 0) return null

  return (
    <section
      aria-labelledby={headingId}
      className="grid min-w-0 gap-2"
      data-slot="documents-pinned"
    >
      <h2 className="font-medium text-muted-foreground text-xs" id={headingId}>
        {texts.pinnedGroups.pinned}
      </h2>
      <ul className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {records.map((record) => {
          const row = documentsRowOf(record)
          const size = documentsSizeOf(record)
          return (
            <Card
              className="min-w-0 flex-row items-center gap-3 p-3"
              data-slot="documents-pinned-item"
              key={record.id}
              render={<li />}
            >
              <DocumentsTypeIcon size="sm" type={row.type} />
              <div className="grid min-w-0 flex-1 gap-0.5">
                <CardTitle
                  className="truncate font-medium text-sm leading-5"
                  render={(heading) => <h3 {...heading} />}
                >
                  {row.settled ? (
                    <button
                      aria-label={texts.openRecord.replace(
                        '{label}',
                        record.name,
                      )}
                      className="max-w-full truncate text-start outline-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
                      onClick={() => report({ id: record.id, type: 'open' })}
                      type="button"
                    >
                      {record.name}
                    </button>
                  ) : (
                    record.name
                  )}
                </CardTitle>
                <CardDescription className="flex min-w-0 items-center gap-1 text-xs tabular-nums">
                  <DocumentsSharedMark record={record} texts={texts} />
                  <span className="truncate">
                    <DataCollectionCaption
                      parts={[
                        labels.options.type[row.type],
                        ...(size ? [size] : []),
                      ]}
                    />
                  </span>
                </CardDescription>
              </div>
              <Button
                aria-label={texts.unpinRecord.replace('{label}', record.name)}
                className="relative z-10"
                onClick={() =>
                  report({ action: 'unpin', ids: [record.id], type: 'run' })
                }
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <PushPinSlashIcon aria-hidden="true" />
              </Button>
            </Card>
          )
        })}
      </ul>
    </section>
  )
}
