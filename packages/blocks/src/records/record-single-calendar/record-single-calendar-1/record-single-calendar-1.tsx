'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { EditableText } from '@tc96/patterns/properties/display/editable-text/editable-text'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/records/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import { RecordGroupActivity } from '../../shared/record-group/record-group-activity'
import { RecordGroupFiles } from '../../shared/record-group/record-group-files'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleHeading } from '../../shared/record-single/record-single-heading'
import { defaultRecordSingleCalendar1Labels } from './labels'
import {
  type RecordSingleCalendar1Schemas,
  recordSingleCalendar1Schemas,
} from './schema-ui'
import type { RecordSingleCalendar1Props } from './types'

/**
 * The page of one appointment, which answers when and where it is: the date with its time, repeat and reminders first in the properties, then the place, the link or the phone, and who takes part. The description comes under a line, then what waits for the user and the activity, with the documents in the sidebar. The appointment of somebody else is the same page without the handlers, so nothing in it can be changed, and without `groups.documents`, which hides them. Canceling is a command of the menu, and a canceled one shows the day it was. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleCalendar1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleCalendar1Props>) {
  const schemas = (schemasProp ??
    recordSingleCalendar1Schemas) as RecordSingleCalendar1Schemas
  const {
    className,
    description,
    groups,
    onDescriptionChange,
    pending = false,
  } = props
  const labels = { ...defaultRecordSingleCalendar1Labels, ...props.labels }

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

  return (
    <SingleShell
      {...shell}
      header={<RecordSingleHeading {...heading} />}
      sidebar={
        <>
          {groups?.documents && !pending ? (
            <RecordGroupFiles
              {...group('documents')}
              defaultOpen
              viewAllLabel={labels.viewAll}
            />
          ) : null}
          <RecordGroupView {...group('record')} defaultOpen={false} />
        </>
      }
    >
      <RecordProperties {...properties} />
      <Separator />
      {(description || onDescriptionChange) && !pending ? (
        <Text
          className="whitespace-pre-line"
          leading="relaxed"
          render={<div />}
        >
          {onDescriptionChange ? (
            <EditableText
              ariaLabel={labels.description}
              multiline
              onCommit={onDescriptionChange}
              placeholder={labels.descriptionPlaceholder}
              value={description ?? null}
            />
          ) : (
            description
          )}
        </Text>
      ) : null}
      <SingleShellSections>
        <RecordSingleAttention {...attention} />
        <RecordGroupActivity {...feed} />
      </SingleShellSections>
    </SingleShell>
  )
}
