'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/records/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { RecordGroupActivity } from '../../shared/record-group/record-group-activity'
import { RecordGroupWidget } from '../../shared/record-group/record-group-widget'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleHeading } from '../../shared/record-single/record-single-heading'
import { RecordSingleNotes } from '../../shared/record-single/record-single-notes'
import { RecordSingleSummary } from '../../shared/record-single/record-single-summary'
import { defaultRecordSingleContract1Labels } from './labels'
import {
  type RecordSingleContract1Schemas,
  recordSingleContract1Schemas,
} from './schema-ui'
import type { RecordSingleContract1Props } from './types'

/**
 * The page of one contract of a law firm, which answers what was agreed and what it brought. After the properties come the free text about the contract (`notes`), what waits for the user and the activity, with, in the sidebar, the totals of the fees, the costs (the expenses and their reimbursements, a subgroup per kind), the installments, closed, and what the contract relates to; when the page is narrow the totals come before the activity. The status is read-only: closing is a command of the menu. `groups.fees`, `groups.installments` and `groups.costs` are absent for who may not see the money, and then they do not show. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleContract1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleContract1Props>) {
  const schemas = (schemasProp ??
    recordSingleContract1Schemas) as RecordSingleContract1Schemas
  const { className, groups, pending = false } = props
  const labels = { ...defaultRecordSingleContract1Labels, ...props.labels }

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
    recordSingleParts(schemas, { ...props, labels })

  const fees = groups?.fees ? <RecordGroupWidget {...group('fees')} /> : null

  return (
    <SingleShell
      {...shell}
      header={<RecordSingleHeading {...heading} />}
      sidebar={
        <>
          <RecordSingleSummary place="sidebar">{fees}</RecordSingleSummary>
          {groups?.costs ? <RecordGroupView {...group('costs')} /> : null}
          {groups?.installments ? (
            <RecordGroupView {...group('installments')} defaultOpen={false} />
          ) : null}
          <RecordGroupView {...group('associations')} />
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
        <RecordSingleSummary place="body">{fees}</RecordSingleSummary>
        <RecordGroupActivity {...feed} />
      </SingleShellSections>
    </SingleShell>
  )
}
