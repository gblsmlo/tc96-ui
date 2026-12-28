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
import { RecordSingleSummary } from '../../shared/record-single/record-single-summary'
import { RecordSingleHeading } from '../../shared/record-single/record-single-heading'
import { RecordSingleNotes } from '../../shared/record-single/record-single-notes'
import { defaultRecordSingleHeadingLabels } from '../../shared/record-single/labels'
import {
  type RecordSingleCrm2Schemas,
  recordSingleCrm2Schemas,
} from './schema-ui'
import type { RecordSingleCrm2Props } from './types'

/**
 * The page of one company as an account of sales, which answers how the account is. It has who the company is and its properties, what waits for the user and the activity, with `summary` first in the sidebar, or before the activity when the page is narrow, then the people, the opportunities and the address, with the documents closed. Under the properties goes the free text about the record (`notes`). It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleCrm2({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleCrm2Props>) {
  const schemas = (schemasProp ??
    recordSingleCrm2Schemas) as RecordSingleCrm2Schemas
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

  return (
    <SingleShell
      className={className}
      header={
        <RecordSingleHeading
          avatar
          icons={icons}
          imageUrl={props.imageUrl}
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
          <RecordGroupView {...group('people')} />
          <RecordGroupView {...group('opportunities')} />
          <RecordGroupView {...group('address')} />
          <RecordSingleDocuments
            {...group('documents')}
            viewAllLabel={labels.viewAll}
          />
          <RecordGroupView {...group('record')} defaultOpen={false} />
        </div>
      }
    >
      <RecordProperties {...properties} />
      <Separator />
      <RecordSingleNotes
        locale={feed.locale}
        notes={props.notes}
        pending={pending}
      />
      <SingleShellSections>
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
      </SingleShellSections>
    </SingleShell>
  )
}
