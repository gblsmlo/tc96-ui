'use client'

import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Button } from '@tc96/primitives/button'
import { Separator } from '@tc96/primitives/separator'
import { Tabs, TabsPanel } from '@tc96/primitives/tabs'
import { Text } from '@tc96/primitives/text'
import { documentsGroup } from '../../shared/record-single/documents'
import { defaultRecordSingleLabels } from '../../shared/record-single/labels'
import {
  recordSingleParts,
  upcomingItems,
} from '../../shared/record-single/parts'
import { RecordSingleActivity } from '../../shared/record-single/record-single-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import {
  RecordSingleTabs,
  RecordSingleTitle,
} from '../../shared/record-single/record-single-header'
import {
  type RecordSingleLeads1Schemas,
  recordSingleLeads1Schemas,
} from './schema-ui'
import type { RecordSingleLeads1Props, RecordSingleLeads1View } from './types'

/**
 * The page of one lead. The overview has the properties and, under a line, what the lead is about, what waits for the user and the latest activity, with the documents closed in the sidebar and, under them, what the lead became, who to call, where it came from and how long the first answer took. The activity, the agenda and the documents open as pages of their own through `view` and `onViewChange`. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleLeads1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleLeads1Props>) {
  const schemas = (schemasProp ??
    recordSingleLeads1Schemas) as RecordSingleLeads1Schemas
  const {
    activities = [],
    alerts,
    className,
    counts,
    description,
    groups,
    onComment,
    onReply,
    onViewChange,
    pending = false,
    recentActivities = [],
    title,
    viewer,
    view = 'overview',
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
  const open = (next: RecordSingleLeads1View) =>
    onViewChange ? () => onViewChange(next) : undefined
  const upcoming = upcomingItems(groups?.agenda)
  const heading = (
    <RecordSingleTitle
      loadingLabel={labels.loading}
      pending={pending}
      title={title}
    />
  )

  if (view === 'overview') {
    const openActivity = open('activity')
    return (
      <SingleShell
        className={className}
        header={heading}
        sidebar={
          <div className="flex flex-col gap-2">
            <RecordGroupView
              {...documents}
              count={counts?.documents ?? groups?.documents?.length}
              defaultOpen={false}
              onViewAll={open('documents')}
              value={documents.value?.slice(0, 3)}
            />
            <RecordGroupView {...group('outcome')} />
            <RecordGroupView {...group('contact')} />
            <RecordGroupView {...group('origin')} />
            <RecordGroupView {...group('firstContact')} />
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
        <div className="flex flex-col gap-4 pt-4">
          <RecordSingleAttention {...attention} labels={labels} />
          <RecordSingleActivity
            {...feed}
            actions={
              openActivity ? (
                <Button onClick={openActivity} size="sm" variant="ghost">
                  {labels.viewAll}
                </Button>
              ) : undefined
            }
            collapsible
            defaultOpen={false}
            entries={recentActivities}
            labels={labels}
            onComment={onComment}
            onReply={onReply}
            schema={schemas.activity}
            viewer={viewer}
          />
        </div>
      </SingleShell>
    )
  }

  const pages = {
    activity: (
      <RecordSingleActivity
        {...feed}
        entries={activities}
        labels={labels}
        onComment={onComment}
        onReply={onReply}
        schema={schemas.activity}
        viewer={viewer}
      />
    ),
    agenda: <RecordGroupView {...group('agenda')} collapsible={false} />,
    documents: (
      <RecordGroupView
        {...documents}
        collapsible={false}
        count={counts?.documents}
      />
    ),
  }

  return (
    <Tabs
      className="min-h-0 flex-1 gap-0"
      onValueChange={(next: RecordSingleLeads1View) => onViewChange?.(next)}
      value={view}
    >
      <SingleShell
        className={className}
        header={
          <>
            {heading}
            <RecordSingleTabs
              label={labels.views}
              tabs={[
                { id: 'overview', label: labels.overview },
                {
                  alert: alerts?.activity,
                  count: props.activityCount,
                  id: 'activity',
                  label: schemas.activity.labels.title,
                },
                {
                  alert: alerts?.agenda,
                  count: counts?.agenda ?? upcoming.length,
                  id: 'agenda',
                  label: schemas.groups.agenda.title,
                },
                {
                  alert: alerts?.documents,
                  count: counts?.documents ?? groups?.documents?.length,
                  id: 'documents',
                  label: schemas.groups.documents.title,
                },
              ]}
            />
          </>
        }
      >
        <TabsPanel className="flex flex-col gap-2" value={view}>
          {pages[view]}
        </TabsPanel>
      </SingleShell>
    </Tabs>
  )
}
