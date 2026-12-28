'use client'

import { ChecklistGroup } from '@tc96/patterns/checklist/composition/checklist-group/checklist-group'
import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import { documentsGroup } from '../../shared/record-single/documents'
import { defaultRecordSingleLabels } from '../../shared/record-single/labels'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleActivity } from '../../shared/record-single/record-single-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleTitle } from '../../shared/record-single/record-single-header'
import {
  type RecordSingleTasks1Schemas,
  recordSingleTasks1Schemas,
} from './schema-ui'
import type { RecordSingleTasks1Props } from './types'

/**
 * The page of one task, whole on one screen: the properties and, under a line, what it asks for, the sub-tasks, what waits for the user and the activity with its comment field, with the documents in the sidebar. The activity is the one of the lawsuit: newest first, with only what is new counted in its title and its filters, grouping and sort in the menu of its header. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleTasks1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleTasks1Props>) {
  const schemas = (schemasProp ??
    recordSingleTasks1Schemas) as RecordSingleTasks1Schemas
  const {
    activities = [],
    className,
    description,
    onComment,
    onReply,
    pending = false,
    subtasks,
    title,
    viewer,
  } = props
  const labels = { ...defaultRecordSingleLabels, ...props.labels }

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
  const documents = documentsGroup(group('documents'))

  return (
    <SingleShell
      className={className}
      header={
        <RecordSingleTitle
          loadingLabel={labels.loading}
          pending={pending}
          title={title}
        />
      }
      sidebar={
        <div className="flex flex-col gap-2">
          <RecordGroupView {...documents} />
          <RecordGroupView {...group('record')} defaultOpen={false} />
        </div>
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
        {subtasks && !pending ? (
          <ChecklistGroup
            chevron="start"
            density="sm"
            {...subtasks}
            locale={feed.locale}
            timeZone={feed.timeZone}
          />
        ) : null}
        <RecordSingleAttention {...attention} labels={labels} />
        <RecordSingleActivity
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
