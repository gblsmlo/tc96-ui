'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleActivity } from '../../shared/record-single/record-single-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleDocuments } from '../../shared/record-single/record-single-documents'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleHeading } from '../../shared/record-single/record-single-heading'
import { RecordSingleNotes } from '../../shared/record-single/record-single-notes'
import { RecordSingleSummary } from '../../shared/record-single/record-single-summary'
import { fittedProperties, offersEntryState } from '../shared/fitted-properties'
import { defaultRecordSingleFinance1Labels } from './labels'
import {
  type RecordSingleFinance1Schemas,
  recordSingleFinance1Schemas,
} from './schema-ui'
import type { RecordSingleFinance1Props } from './types'

const optionalProperties = [
  'counterpartAccount',
  'discount',
  'discountReason',
  'feeType',
  'paidAmount',
  'paidDifference',
]

/**
 * The page of one entry of the finances, which answers whether the money came in or went out, and why. It serves an income, an expense, a transfer and client money: the counterpart account, the fee type, the discount with its reason, and the paid amount with its difference from what was due show only when they have a value, and so do the charge, the installments and the documents. `propertyAccess` locks or hides a property of one entry, and `onTitleChange` makes the title a field. An overdue state is shown and never offered, since the due date decides it. After the properties come the free text about the entry (`notes`), what waits for the user and the activity, with `summary` first in the sidebar, or before the activity when the page is narrow, then the client, the case and the charge, and, closed, the installments and the documents, with the commands of each row in its menu, and the movements of the entry, which open only by `href`. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleFinance1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleFinance1Props>) {
  const schemas = (schemasProp ??
    recordSingleFinance1Schemas) as RecordSingleFinance1Schemas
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
  const labels = { ...defaultRecordSingleFinance1Labels, ...props.labels }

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
      offers: offersEntryState,
      access: props.propertyAccess,
      optional: optionalProperties,
    },
  )
  const { onItemAction } = props
  const itemActionOf = (id: 'documents' | 'installments') =>
    onItemAction
      ? (item: string, action: string) => onItemAction(id, item, action)
      : undefined

  return (
    <SingleShell
      className={className}
      header={
        <RecordSingleHeading
          editing={
            props.onTitleChange
              ? { label: labels.title, onChange: props.onTitleChange }
              : undefined
          }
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
          <RecordGroupView {...group('client')} count={false} />
          <RecordGroupView {...group('case')} count={false} />
          {props.groups?.charge && !pending ? (
            <RecordGroupView {...group('charge')} />
          ) : null}
          {props.groups?.installments && !pending ? (
            <RecordGroupView
              {...group('installments')}
              defaultOpen={false}
              onItemAction={itemActionOf('installments')}
            />
          ) : null}
          <RecordGroupView
            {...group('movements')}
            defaultOpen={false}
            onItemOpen={undefined}
          />
          {props.groups?.documents && !pending ? (
            <RecordSingleDocuments
              {...group('documents')}
              onItemAction={itemActionOf('documents')}
              viewAllLabel={labels.viewAll}
            />
          ) : null}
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
      <div className="flex flex-col gap-4 pt-4">
        <RecordSingleAttention {...attention} labels={labels} />
        <RecordSingleSummary place="body">{summary}</RecordSingleSummary>
        <RecordSingleActivity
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
      </div>
    </SingleShell>
  )
}
