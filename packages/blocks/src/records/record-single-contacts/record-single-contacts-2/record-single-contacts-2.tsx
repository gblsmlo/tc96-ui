'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordGroupActivity } from '../../shared/record-group/record-group-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordGroupFiles } from '../../shared/record-group/record-group-files'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleTitle } from '../../shared/record-single/record-single-header'
import { RecordSingleNotes } from '../../shared/record-single/record-single-notes'
import { defaultRecordSingleContacts2Labels } from './labels'
import {
  type RecordSingleContacts2Schemas,
  recordSingleContacts2Schemas,
} from './schema-ui'
import type { RecordSingleContacts2Props } from './types'

/**
 * The page of one company. It has, under a line, the free text about the company (`notes`), what waits for the user, its leads and the activity, newest first, with only what is new counted in its title and its filters, grouping and sort in the menu of its header, with `summary` first in the sidebar, then its associations (the people who answer for the company, the tasks and the appointments), the address and the documents closed. More activities load in place through `onActivityLoadMore`. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleContacts2({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleContacts2Props>) {
  const schemas = (schemasProp ??
    recordSingleContacts2Schemas) as RecordSingleContacts2Schemas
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
  const labels = { ...defaultRecordSingleContacts2Labels, ...props.labels }

  if (props.error && !pending) {
    return (
      <RecordSingleError
        className={className}
        labels={labels}
        onRetry={props.onRetry}
      />
    )
  }

  const { attention, feed, group, properties } = recordSingleParts(schemas, {
    ...props,
    propertiesLabel: labels.properties,
  })

  const heading = (
    <RecordSingleTitle
      editing={
        props.onTitleChange
          ? { label: labels.title, onChange: props.onTitleChange }
          : undefined
      }
      loadingLabel={labels.loading}
      pending={pending}
      title={title}
    />
  )

  return (
    <SingleShell
      className={className}
      header={heading}
      sidebar={
        <div className="flex flex-col gap-2">
          {summary}
          <RecordGroupView {...group('associations')} />
          <RecordGroupView {...group('address')} />
          <RecordGroupFiles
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
        <RecordGroupView {...group('leads')} chevron="start" variant="plain" />
        <RecordGroupActivity
          {...feed}
          collapsible
          count={undefined}
          defaultOpen={false}
          entries={activities}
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
