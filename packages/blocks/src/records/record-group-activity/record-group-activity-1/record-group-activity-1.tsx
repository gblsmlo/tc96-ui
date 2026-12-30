'use client'

import { RecordGroupActivity } from '../../shared/record-group/record-group-activity'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { defaultRecordGroupActivity1Labels } from './labels'
import { recordGroupActivity1Schema } from './schema-ui'
import type { RecordGroupActivity1Props } from './types'

/** The activity of a record as a group: comments, changes and emails in one feed, answers inside the thread, and the comment field at the end, on `ActivityFeed` and `Composer`. The kinds, the filters, the sort and the texts of the feed come from `recordGroupActivity1Schema` (`schema-ui.ts`, the file to edit) or from `schema`. It never fetches, filters or sorts: the app passes the entries already in order; `pending`, then `error`, take precedence. */
export function RecordGroupActivity1({
  error = false,
  labels: labelsProp,
  onRetry,
  pending = false,
  schema = recordGroupActivity1Schema,
  variant = 'card',
  ...props
}: Readonly<RecordGroupActivity1Props>) {
  const labels = { ...defaultRecordGroupActivity1Labels, ...labelsProp }

  if (error && !pending) {
    return (
      <RecordSingleError
        className={props.className}
        labels={labels}
        onRetry={onRetry}
      />
    )
  }

  return (
    <RecordGroupActivity
      {...props}
      labels={labels}
      loading={pending}
      schema={schema}
      variant={variant}
    />
  )
}
