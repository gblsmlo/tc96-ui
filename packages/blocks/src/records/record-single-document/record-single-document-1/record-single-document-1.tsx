'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordProperties } from '@tc96/patterns/records/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { RecordGroupActivity } from '../../shared/record-group/record-group-activity'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleHeading } from '../../shared/record-single/record-single-heading'
import { RecordSingleNotes } from '../../shared/record-single/record-single-notes'
import { defaultRecordSingleDocument1Labels } from './labels'
import {
  type RecordSingleDocument1Schemas,
  recordSingleDocument1Schemas,
} from './schema-ui'
import type { RecordSingleDocument1Props } from './types'

/**
 * The page of one note, which is its text: the title, who wrote it and who reads it in the properties, then the text (`notes`), which takes the rest of the page, and the activity, closed. It has no sidebar and nothing that waits for the user. `notes.onFocusChange` says when the person leaves the text, to save it. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleDocument1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleDocument1Props>) {
  const schemas = (schemasProp ??
    recordSingleDocument1Schemas) as RecordSingleDocument1Schemas
  const { className, notes, pending = false } = props
  const labels = { ...defaultRecordSingleDocument1Labels, ...props.labels }

  if (props.error && !pending) {
    return (
      <RecordSingleError
        className={className}
        labels={labels}
        onRetry={props.onRetry}
      />
    )
  }

  const { feed, heading, properties, shell } = recordSingleParts(schemas, {
    ...props,
    labels,
  })

  return (
    <SingleShell {...shell} header={<RecordSingleHeading {...heading} />}>
      <RecordProperties {...properties} />
      <Separator />
      <RecordSingleNotes
        labels={labels}
        locale={feed.locale}
        notes={notes && { contentClassName: 'min-h-96', ...notes }}
        pending={pending}
      />
      <SingleShellSections>
        <RecordGroupActivity {...feed} />
      </SingleShellSections>
    </SingleShell>
  )
}
