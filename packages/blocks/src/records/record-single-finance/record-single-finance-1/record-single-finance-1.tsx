'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Button } from '@tc96/primitives/button'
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
import type {
  RecordSingleFinance1AddableGroup,
  RecordSingleFinance1Contract,
  RecordSingleFinance1Props,
} from './types'

const optionalProperties = [
  'counterpartAccount',
  'discountReason',
  'feeType',
  'paidAmount',
  'paidDifference',
]

function ContractLink({
  href,
  renderLink,
  title,
}: Readonly<
  RecordSingleFinance1Contract & Pick<RecordSingleFinance1Props, 'renderLink'>
>) {
  if (!href) return <span className="truncate">{title}</span>
  return (
    <Button
      render={renderLink?.(href) ?? <a href={href} />}
      size="sm"
      variant="link"
    >
      {title}
    </Button>
  )
}

/**
 * The page of one entry of the finances, which answers whether the money came in or went out, and why. It serves an income, an expense, a transfer and client money: the counterpart account, the fee type, the reason of the discount, and the paid amount with its difference from what was due show only when they have a value, and so do the contract, the charge, the installments, the documents and the fees that depend on the outcome of the case (`expected`), apart from what is owed. `propertyAccess` locks or hides a property of one entry, `addableGroups` says which groups have an add button, and `onTitleChange` makes the title a field. An overdue state is shown and never offered, since the due date decides it. After the properties come the free text about the entry (`notes`), what waits for the user and the activity, which has the movements of the money, with `summary` first in the sidebar, or before the activity when the page is narrow, then every group closed: the client, the case, the charge with the contract in its last row, the expected fees, and the installments and the documents, with the commands of each row in its menu. It never fetches; `pending`, then `error`, take precedence.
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
    contract,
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
  const { addableGroups, onItemAction } = props
  const addOf = (id: RecordSingleFinance1AddableGroup) =>
    addableGroups && !addableGroups.includes(id) ? { onAdd: undefined } : {}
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
          <RecordGroupView
            {...group('client')}
            {...addOf('client')}
            count={false}
            defaultOpen={false}
          />
          <RecordGroupView
            {...group('case')}
            {...addOf('case')}
            count={false}
            defaultOpen={false}
          />
          {(props.groups?.charge || contract) && !pending ? (
            <RecordGroupView
              {...group('charge')}
              defaultOpen={false}
              slots={{
                contract: contract ? (
                  <ContractLink {...contract} renderLink={props.renderLink} />
                ) : undefined,
              }}
            />
          ) : null}
          {props.groups?.expected && !pending ? (
            <RecordGroupView
              {...group('expected')}
              count={false}
              defaultOpen={false}
            />
          ) : null}
          {props.groups?.installments && !pending ? (
            <RecordGroupView
              {...group('installments')}
              defaultOpen={false}
              onItemAction={itemActionOf('installments')}
            />
          ) : null}
          {props.groups?.documents && !pending ? (
            <RecordSingleDocuments
              {...group('documents')}
              {...addOf('documents')}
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
