'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleActivity } from '../../shared/record-single/record-single-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleDocuments } from '../../shared/record-single/record-single-documents'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleTitle } from '../../shared/record-single/record-single-header'
import { RecordSingleNotes } from '../../shared/record-single/record-single-notes'
import { defaultRecordSingleCrm1Labels } from './labels'
import {
  type RecordSingleCrm1Schemas,
  recordSingleCrm1Schemas,
} from './schema-ui'
import type { RecordSingleCrm1Props } from './types'

/**
 * The page of one record of a CRM, such as a lead, a deal or an opportunity. It has the properties and, under a line, the free text about the record (`notes`), what waits for the user and the activity, with the documents closed in the sidebar and, under them, the records it relates to, who to call, where it came from and how long the first answer took. The activity is the one of the lawsuit: newest first, with only what is new counted in its title and its filters, grouping and sort in the menu of its header; more of it loads in place through `onActivityLoadMore`. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleCrm1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleCrm1Props>) {
  const schemas = (schemasProp ??
    recordSingleCrm1Schemas) as RecordSingleCrm1Schemas
  const {
    activities = [],
    className,
    onComment,
    onReply,
    pending = false,
    title,
    viewer,
  } = props
  const labels = { ...defaultRecordSingleCrm1Labels, ...props.labels }

  if (props.error && !pending) {
    return (
      <RecordSingleError
        className={className}
        labels={labels}
        onRetry={props.onRetry}
      />
    )
  }

  const { attention, feed, group, properties } = recordSingleParts(schemas, {
    ...props,
    propertiesLabel: labels.properties,
  })
  const heading = (
    <RecordSingleTitle
      editing={
        props.onTitleChange
          ? { label: labels.title, onChange: props.onTitleChange }
          : undefined
      }
      loadingLabel={labels.loading}
      pending={pending}
      title={title}
    />
  )

  return (
    <SingleShell
      className={className}
      header={heading}
      sidebar={
        <div className="flex flex-col gap-2">
          <RecordSingleDocuments
            {...group('documents')}
            viewAllLabel={labels.viewAll}
          />
          <RecordGroupView {...group('related')} />
          <RecordGroupView {...group('contact')} />
          <RecordGroupView {...group('origin')} />
          <RecordGroupView {...group('firstContact')} />
          <RecordGroupView {...group('record')} defaultOpen={false} />
        </div>
      }
    >
      <RecordProperties {...properties} />
      <Separator />
      <RecordSingleNotes
        locale={feed.locale}
        notes={props.notes}
        pending={pending}
      />
      <SingleShellSections>
        <RecordSingleAttention {...attention} labels={labels} />
        <RecordSingleActivity
          {...feed}
          collapsible
          count={undefined}
          defaultOpen={false}
          entries={activities}
          foldUpdates={false}
          labels={labels}
          onComment={onComment}
          onReply={onReply}
          schema={schemas.activity}
          viewer={viewer}
        />
      </SingleShellSections>
    </SingleShell>
  )
}
