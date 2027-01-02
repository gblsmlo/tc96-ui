'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/records/record-properties/composition/record-properties/record-properties'
import { Button } from '@tc96/primitives/button'
import { Separator } from '@tc96/primitives/separator'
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
  offersEntryState,
} from '../../shared/record-properties/fitted-properties'
import { defaultRecordSingleFinance1Labels } from './labels'
import {
  type RecordSingleFinance1Schemas,
  recordSingleFinance1Schemas,
} from './schema-ui'
import type {
  RecordSingleFinance1Contract,
  RecordSingleFinance1Props,
} from './types'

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
  const { className, contract, pending = false, summary } = props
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

  const { attention, feed, group, heading, properties, shell } =
    recordSingleParts(schemas, {
      ...props,
      labels,
    })
  const visibleProperties = fittedProperties(
    properties.schema,
    properties.value,
    { offers: offersEntryState },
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
          <RecordGroupView
            {...group('case')}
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
            <RecordGroupView {...group('installments')} defaultOpen={false} />
          ) : null}
          {props.groups?.documents && !pending ? (
            <RecordGroupFiles
              {...group('documents')}
              viewAllLabel={labels.viewAll}
            />
          ) : null}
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
