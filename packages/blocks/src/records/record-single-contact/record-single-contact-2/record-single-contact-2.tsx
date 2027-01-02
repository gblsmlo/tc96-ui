'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/records/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordGroupActivity } from '../../shared/record-group/record-group-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordGroupFiles } from '../../shared/record-group/record-group-files'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleTitle } from '../../shared/record-single/record-single-header'
import { RecordSingleNotes } from '../../shared/record-single/record-single-notes'
import { defaultRecordSingleContact2Labels } from './labels'
import {
  type RecordSingleContact2Schemas,
  recordSingleContact2Schemas,
} from './schema-ui'
import type { RecordSingleContact2Props } from './types'

/**
 * The page of one company. It has, under a line, the free text about the company (`notes`), what waits for the user, its leads and the activity, newest first, with only what is new counted in its title and its filters, grouping and sort in the menu of its header, with `summary` first in the sidebar, then its associations (the people who answer for the company, the tasks and the appointments), the address and the documents closed. More activities load in place through `onActivityLoadMore`. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleContact2({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleContact2Props>) {
  const schemas = (schemasProp ??
    recordSingleContact2Schemas) as RecordSingleContact2Schemas
  const { className, pending = false, summary } = props
  const labels = { ...defaultRecordSingleContact2Labels, ...props.labels }

  if (props.error && !pending) {
    return (
      <RecordSingleError
        className={className}
        labels={labels}
        onRetry={props.onRetry}
      />
    )
  }

  const { attention, feed, group, heading, properties, shell } =
    recordSingleParts(schemas, {
      ...props,
      labels,
    })

  return (
    <SingleShell
      {...shell}
      header={<RecordSingleTitle {...heading} />}
      sidebar={
        <>
          {summary}
          <RecordGroupView {...group('associations')} />
          <RecordGroupView {...group('address')} />
          <RecordGroupFiles
            {...group('documents')}
            viewAllLabel={labels.viewAll}
          />
          <RecordGroupView {...group('record')} defaultOpen={false} />
        </>
      }
    >
      <RecordProperties {...properties} />
      <Separator />
      <RecordSingleNotes
        labels={labels}
        locale={feed.locale}
        notes={props.notes}
        pending={pending}
      />
      <SingleShellSections>
        <RecordSingleAttention {...attention} />
        <RecordGroupView {...group('leads')} chevron="start" variant="plain" />
        <RecordGroupActivity {...feed} />
      </SingleShellSections>
    </SingleShell>
  )
}
