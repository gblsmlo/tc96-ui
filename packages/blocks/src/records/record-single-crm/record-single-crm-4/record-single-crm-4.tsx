'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleActivity } from '../../shared/record-single/record-single-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleDocuments } from '../../shared/record-single/record-single-documents'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { CrmRecordNotes } from '../shared/crm-record-notes'
import { CrmRecordSummary } from '../shared/crm-record-summary'
import { CrmRecordTitle } from '../shared/crm-record-title'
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
  const {
    activities = [],
    className,
    onComment,
    onNextStepAdd,
    onReply,
    outcome,
    pending = false,
    summary,
    title,
    viewer,
  } = props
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

  const { attention, feed, group, icons, properties } = recordSingleParts(
    schemas,
    {
      ...props,
      groups: pending ? undefined : props.groups,
      propertiesLabel: labels.properties,
    },
  )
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
  const visibleProperties = {
    ...schemas.properties,
    properties: schemas.properties.properties.filter(
      ({ id }) => id !== 'lossReason' || outcome === 'lost',
    ),
  } as unknown as RecordSingleCrm4Schemas['properties']

  return (
    <SingleShell
      className={className}
      header={
        <CrmRecordTitle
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
          <CrmRecordSummary place="sidebar">{summary}</CrmRecordSummary>
          <RecordGroupView {...group('contact')} count={false} />
          <RecordGroupView {...group('company')} count={false} />
          <RecordSingleDocuments
            {...group('documents')}
            viewAllLabel={labels.viewAll}
          />
          <RecordGroupView {...group('record')} defaultOpen={false} />
        </div>
      }
    >
      <RecordProperties {...properties} schema={visibleProperties} />
      <Separator />
      <CrmRecordNotes
        locale={feed.locale}
        notes={props.notes}
        pending={pending}
      />
      <SingleShellSections>
        <RecordSingleAttention {...nextStep} labels={labels} />
        <CrmRecordSummary place="body">{summary}</CrmRecordSummary>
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
      </SingleShellSections>
    </SingleShell>
  )
}
