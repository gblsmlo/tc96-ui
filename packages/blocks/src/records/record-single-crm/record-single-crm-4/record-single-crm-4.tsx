'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/records/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordGroupActivity } from '../../shared/record-group/record-group-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordGroupFiles } from '../../shared/record-group/record-group-files'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleSummary } from '../../shared/record-single/record-single-summary'
import { RecordSingleHeading } from '../../shared/record-single/record-single-heading'
import { RecordSingleNotes } from '../../shared/record-single/record-single-notes'
import { defaultRecordSingleCrm4Labels } from './labels'
import {
  type RecordSingleCrm4Schemas,
  recordSingleCrm4Schemas,
} from './schema-ui'
import type { RecordSingleCrm4Props } from './types'

/**
 * The page of one opportunity, which answers what is missing to close it. It has the deal and its properties, with the loss reason only when it was lost, the next step and the activity, with `summary` first in the sidebar, or before the activity when the page is narrow, then the main contact and the company, with the documents closed. An open opportunity with nothing in `attention` shows a warning that asks for the next step through `onNextStepAdd`. Under the properties goes the free text about the record (`notes`). It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleCrm4({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleCrm4Props>) {
  const schemas = (schemasProp ??
    recordSingleCrm4Schemas) as RecordSingleCrm4Schemas
  const { className, onNextStepAdd, outcome, pending = false, summary } = props
  const labels = { ...defaultRecordSingleCrm4Labels, ...props.labels }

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
      propertyAccess: {
        ...props.propertyAccess,
        ...(outcome === 'lost' ? {} : { lossReason: 'hidden' }),
      },
    })
  const withoutNextStep =
    !pending && !outcome && onNextStepAdd && attention.items.length === 0
  const nextStep = withoutNextStep
    ? {
        ...attention,
        items: [
          {
            icon: 'overdue',
            id: 'next-step',
            title: labels.noNextStep,
            tone: 'warning',
          } as const,
        ],
        onAction: undefined,
        onSelect: onNextStepAdd,
      }
    : attention
  return (
    <SingleShell
      {...shell}
      header={<RecordSingleHeading {...heading} />}
      sidebar={
        <>
          <RecordSingleSummary place="sidebar">{summary}</RecordSingleSummary>
          <RecordGroupView {...group('contact')} count={false} />
          <RecordGroupView {...group('company')} count={false} />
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
      <RecordSingleNotes
        labels={labels}
        locale={feed.locale}
        notes={props.notes}
        pending={pending}
      />
      <SingleShellSections>
        <RecordSingleAttention {...nextStep} />
        <RecordSingleSummary place="body">{summary}</RecordSingleSummary>
        <RecordGroupActivity {...feed} />
      </SingleShellSections>
    </SingleShell>
  )
}
