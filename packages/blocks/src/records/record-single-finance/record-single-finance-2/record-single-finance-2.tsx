'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { defaultRecordSingleHeadingLabels } from '../../shared/record-single/labels'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordGroupActivity } from '../../shared/record-group/record-group-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordGroupFiles } from '../../shared/record-group/record-group-files'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleHeading } from '../../shared/record-single/record-single-heading'
import { RecordSingleNotes } from '../../shared/record-single/record-single-notes'
import { RecordSingleSummary } from '../../shared/record-single/record-single-summary'
import {
  fittedProperties,
  offersPaymentState,
} from '../../shared/record-properties/fitted-properties'
import {
  type RecordSingleFinance2Schemas,
  recordSingleFinance2Schemas,
} from './schema-ui'
import type { RecordSingleFinance2Props } from './types'

/**
 * The page of one payment, which answers whether it went through. What it paid, the entries and their contract, goes in `summary`. It has the state, the amount, the date and the method, the free text about it (`notes`), what waits for the user and the activity with the events of the payment provider, with `summary` first in the sidebar, or before the activity when the page is narrow, then the client, the data of the transaction, the refund, only when there is one, and the documents, closed. A failed state is shown and never offered, since the provider decides it. Refunds go in `moreActions`. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleFinance2({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleFinance2Props>) {
  const schemas = (schemasProp ??
    recordSingleFinance2Schemas) as RecordSingleFinance2Schemas
  const {
    activities = [],
    className,
    onComment,
    onReply,
    pending = false,
    summary,
    title,
    viewer,
  } = props
  const labels = { ...defaultRecordSingleHeadingLabels, ...props.labels }

  if (props.error && !pending) {
    return (
      <RecordSingleError
        className={className}
        labels={labels}
        onRetry={props.onRetry}
      />
    )
  }

  const { attention, feed, group, icons, properties } = recordSingleParts(
    schemas,
    {
      ...props,
      groups: pending ? undefined : props.groups,
      propertiesLabel: labels.properties,
    },
  )
  const visibleProperties = fittedProperties(
    schemas.properties,
    pending ? undefined : props.properties,
    {
      offers: offersPaymentState,
    },
  )

  return (
    <SingleShell
      className={className}
      header={
        <RecordSingleHeading
          icons={icons}
          labels={labels}
          moreActions={props.moreActions}
          onMoreAction={props.onMoreAction}
          pending={pending}
          subtitle={props.subtitle}
          title={title}
        />
      }
      sidebar={
        <div className="flex flex-col gap-2">
          <RecordSingleSummary place="sidebar">{summary}</RecordSingleSummary>
          <RecordGroupView
            {...group('client')}
            count={false}
            defaultOpen={false}
          />
          <RecordGroupView {...group('transaction')} defaultOpen={false} />
          {props.groups?.refund && !pending ? (
            <RecordGroupView {...group('refund')} defaultOpen={false} />
          ) : null}
          <RecordGroupFiles
            {...group('documents')}
            viewAllLabel={labels.viewAll}
          />
          <RecordGroupView {...group('record')} defaultOpen={false} />
        </div>
      }
    >
      <RecordProperties {...properties} schema={visibleProperties} />
      <Separator />
      <RecordSingleNotes
        locale={feed.locale}
        notes={props.notes}
        pending={pending}
      />
      <SingleShellSections>
        <RecordSingleAttention {...attention} labels={labels} />
        <RecordSingleSummary place="body">{summary}</RecordSingleSummary>
        <RecordGroupActivity
          {...feed}
          collapsible
          count={undefined}
          defaultOpen={false}
          entries={pending ? [] : activities}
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
