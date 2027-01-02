'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/records/record-properties/composition/record-properties/record-properties'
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
  const { className, pending = false, summary } = props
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

  const { attention, feed, group, heading, properties, shell } =
    recordSingleParts(schemas, {
      ...props,
      labels,
    })
  const visibleProperties = fittedProperties(
    properties.schema,
    properties.value,
    { offers: offersPaymentState },
  )

  return (
    <SingleShell
      {...shell}
      header={<RecordSingleHeading {...heading} />}
      sidebar={
        <>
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
        </>
      }
    >
      <RecordProperties {...properties} schema={visibleProperties} />
      <Separator />
      <RecordSingleNotes
        labels={labels}
        locale={feed.locale}
        notes={props.notes}
        pending={pending}
      />
      <SingleShellSections>
        <RecordSingleAttention {...attention} />
        <RecordSingleSummary place="body">{summary}</RecordSingleSummary>
        <RecordGroupActivity {...feed} />
      </SingleShellSections>
    </SingleShell>
  )
}
