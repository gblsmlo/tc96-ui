'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/records/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import { RecordGroupActivity } from '../../shared/record-group/record-group-activity'
import { RecordGroupFiles } from '../../shared/record-group/record-group-files'
import { RecordGroupWidget } from '../../shared/record-group/record-group-widget'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleHeading } from '../../shared/record-single/record-single-heading'
import { RecordSingleSummary } from '../../shared/record-single/record-single-summary'
import { defaultRecordSingleLegal2Labels } from './labels'
import {
  type RecordSingleLegal2Schemas,
  recordSingleLegal2Schemas,
} from './schema-ui'
import type { RecordSingleLegal2Props } from './types'

/**
 * The page of one case, the work of a law firm that has no lawsuit of its own. It has who it is for and in what phase it is, what it is about, what waits for the user and the activity, with, in the sidebar, the totals of the fees, what the case relates to (the lead it came from, the lawsuits and the contract, a subgroup per kind) and the documents, closed. When the page is narrow the fees come before the activity. `groups.fees` is absent for who may not see the money, and then they do not show. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleLegal2({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleLegal2Props>) {
  const schemas = (schemasProp ??
    recordSingleLegal2Schemas) as RecordSingleLegal2Schemas
  const { className, description, groups, pending = false } = props
  const labels = { ...defaultRecordSingleLegal2Labels, ...props.labels }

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
          <RecordGroupView {...group('associations')} />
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
      {description && !pending ? (
        <Text leading="relaxed" render={<p />}>
          {description}
        </Text>
      ) : null}
      <SingleShellSections>
        <RecordSingleAttention {...attention} />
        <RecordSingleSummary place="body">{fees}</RecordSingleSummary>
        <RecordGroupActivity {...feed} />
      </SingleShellSections>
    </SingleShell>
  )
}
