'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import { defaultRecordSingleLabels } from '../../shared/record-single/labels'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleActivity } from '../../shared/record-single/record-single-activity'
import { RecordSingleAlertGroup } from '../../shared/record-single/record-single-alert-group'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleDocuments } from '../../shared/record-single/record-single-documents'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleTitle } from '../../shared/record-single/record-single-header'
import {
  type RecordSingleContacts2Schemas,
  recordSingleContacts2Schemas,
} from './schema-ui'
import type { RecordSingleContacts2Props } from './types'

/**
 * The page of one company. It has, under a line, the people who answer for the company, its contracts and its leads, what waits for the user and the latest activity, with the money and the documents closed in the sidebar over the address. More activities load in place through `onActivityLoadMore`. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleContacts2({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleContacts2Props>) {
  const schemas = (schemasProp ??
    recordSingleContacts2Schemas) as RecordSingleContacts2Schemas
  const {
    activities = [],
    alerts,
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
          <RecordSingleAlertGroup
            alert={alerts?.money}
            title={schemas.groups.money.title}
          >
            <RecordGroupView
              {...group('money')}
              collapsible={false}
              schema={{ ...schemas.groups.money, title: '' }}
              variant="plain"
            />
          </RecordSingleAlertGroup>
          <RecordSingleDocuments
            {...group('documents')}
            viewAllLabel={labels.viewAll}
          />
          <RecordGroupView {...group('address')} />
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
      <RecordGroupView {...group('people')} />
      <RecordGroupView {...group('contracts')} />
      <RecordGroupView {...group('leads')} />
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
