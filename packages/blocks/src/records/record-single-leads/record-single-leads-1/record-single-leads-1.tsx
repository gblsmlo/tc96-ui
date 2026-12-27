'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import { defaultRecordSingleLabels } from '../../shared/record-single/labels'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleActivity } from '../../shared/record-single/record-single-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleDocuments } from '../../shared/record-single/record-single-documents'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleTitle } from '../../shared/record-single/record-single-header'
import {
  type RecordSingleLeads1Schemas,
  recordSingleLeads1Schemas,
} from './schema-ui'
import type { RecordSingleLeads1Props } from './types'

/**
 * The page of one lead. It has the properties and, under a line, what the lead is about, what waits for the user and the latest activity, with the documents closed in the sidebar and, under them, what the lead became, who to call, where it came from and how long the first answer took. More activities load in place through `onActivityLoadMore`. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleLeads1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleLeads1Props>) {
  const schemas = (schemasProp ??
    recordSingleLeads1Schemas) as RecordSingleLeads1Schemas
  const {
    activities = [],
    className,
    description,
    onComment,
    onReply,
    pending = false,
    title,
    viewer,
  } = props
  const labels = { ...defaultRecordSingleLabels, ...props.labels }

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
          <RecordGroupView {...group('outcome')} />
          <RecordGroupView {...group('contact')} />
          <RecordGroupView {...group('origin')} />
          <RecordGroupView {...group('firstContact')} />
          <RecordGroupView {...group('record')} defaultOpen={false} />
        </div>
      }
    >
      <RecordProperties {...properties} />
      <Separator />
      {description && !pending ? (
        <Text leading="relaxed" render={<p />}>
          {description}
        </Text>
      ) : null}
      <div className="flex flex-col gap-4 pt-4">
        <RecordSingleAttention {...attention} labels={labels} />
        <RecordSingleActivity
          {...feed}
          collapsible
          defaultOpen={false}
          entries={activities}
          labels={labels}
          onComment={onComment}
          onReply={onReply}
          schema={schemas.activity}
          viewer={viewer}
        />
      </div>
    </SingleShell>
  )
}
