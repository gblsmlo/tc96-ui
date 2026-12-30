'use client'

import type { ActivityDefinition } from '@tc96/patterns/activity/core'
import { RecordPreviewView } from '@tc96/patterns/record-preview/composition/record-preview-view/record-preview-view'
import type {
  RecordPreviewTabsDefinition,
  RecordPreviewViewProps,
} from '@tc96/patterns/record-preview/core'
import {
  RecordGroupActivity,
  type RecordGroupActivityProps,
} from '../../shared/record-group/record-group-activity'
import { emailActivitySchema } from '../../shared/record-single/schemas'
import { recordGroupIcons } from '../../shared/record-group/icons'
import { recordGroupLabels } from '../../shared/record-group/labels'
import { recordPreviewLabels } from '../shared/labels'
import { recordPreviewTabIcons } from './tab-icons'

export interface RecordPreview2Activity extends Omit<
  RecordGroupActivityProps<ActivityDefinition>,
  'loading' | 'schema' | 'variant'
> {
  /** The activity with the texts and the connectors of the app; comments, changes and emails by default. */
  schema?: ActivityDefinition
}

export type RecordPreview2Props<
  S extends RecordPreviewTabsDefinition = RecordPreviewTabsDefinition,
> = RecordPreviewViewProps<S> & {
  /** Fills the schema's `activity` slot with the feed and its comment field; without it the slot stays empty. */
  activity?: RecordPreview2Activity
}

/** The quick view of a row (a task, a finance entry, a matter) in a right-side sheet, built from a `display: 'tabs'` schema made with `defineRecordPreview`: it splits its groups into tabs, one per category, each a `card` `RecordGroupView` with its slice of `value`. An `activity` slot in the schema shows the activity of the record, an `ActivityFeed` with the comment field, from the `activity` prop. The schemas sit next to it (`<variation>-schema-ui.ts`, the files to edit) and assemble the group schemas of `shared/record-group/`. Texts are English by default and dates `en-US`; `labels`, `groupLabels`, `locale` and `calendarLocale` override them. It holds no record and never fetches or saves: values arrive through `value` and leave through `onValueChange` and the handlers in `groups` and `activity`. */
export function RecordPreview2<S extends RecordPreviewTabsDefinition>({
  activity,
  groupLabels,
  icons,
  labels,
  locale = 'en-US',
  slots,
  ...props
}: Readonly<RecordPreview2Props<S>>) {
  const loading = props.status === 'loading'

  return (
    <RecordPreviewView
      {...props}
      groupLabels={{ ...recordGroupLabels, ...groupLabels }}
      icons={{ ...recordGroupIcons, ...recordPreviewTabIcons, ...icons }}
      labels={{ ...recordPreviewLabels, ...labels }}
      locale={locale}
      slots={
        {
          ...slots,
          ...(activity && {
            activity: (
              <RecordGroupActivity
                locale={locale}
                timeZone={props.timeZone}
                {...activity}
                entries={loading ? [] : activity.entries}
                loading={loading}
                schema={activity.schema ?? emailActivitySchema}
                variant={
                  (props.variant ?? 'card') === 'card' ? 'card' : 'plain'
                }
              />
            ),
          }),
        } as RecordPreviewViewProps<S>['slots']
      }
    />
  )
}
