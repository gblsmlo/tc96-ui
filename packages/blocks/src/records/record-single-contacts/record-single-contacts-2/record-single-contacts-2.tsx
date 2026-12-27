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
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleActivity } from '../../shared/record-single/record-single-activity'
import { RecordSingleAlertGroup } from '../../shared/record-single/record-single-alert-group'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import {
  RecordSingleTabs,
  RecordSingleTitle,
} from '../../shared/record-single/record-single-header'
import {
  type RecordSingleContacts2Schemas,
  recordSingleContacts2Schemas,
} from './schema-ui'
import type {
  RecordSingleContacts2Props,
  RecordSingleContacts2View,
} from './types'

/**
 * The page of one company. The overview has, under a line, the people who answer for the company, its contracts and its leads, what waits for the user and the latest activity, with the money and the documents closed in the sidebar over the address. The activity, the money and the documents open as pages of their own through `view` and `onViewChange`. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleContacts2({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleContacts2Props>) {
  const schemas = (schemasProp ??
    recordSingleContacts2Schemas) as RecordSingleContacts2Schemas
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
  const open = (next: RecordSingleContacts2View) =>
    onViewChange ? () => onViewChange(next) : undefined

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
            <RecordSingleAlertGroup
              alert={alerts?.money}
              onViewAll={open('money')}
              title={schemas.groups.money.title}
              viewAllLabel={labels.viewAll}
            >
              <RecordGroupView
                {...group('money')}
                collapsible={false}
                schema={{ ...schemas.groups.money, title: '' }}
                variant="plain"
              />
            </RecordSingleAlertGroup>
            <RecordGroupView
              {...documents}
              count={counts?.documents ?? groups?.documents?.length}
              defaultOpen={false}
              onViewAll={open('documents')}
              value={documents.value?.slice(0, 3)}
            />
            <RecordGroupView {...group('address')} />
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
        <RecordGroupView {...group('people')} />
        <RecordGroupView {...group('contracts')} />
        <RecordGroupView {...group('leads')} />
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
    documents: (
      <RecordGroupView
        {...documents}
        collapsible={false}
        count={counts?.documents}
      />
    ),
    money: (
      <>
        <RecordGroupView {...group('fees')} />
        <RecordGroupView {...group('installments')} />
      </>
    ),
  }

  return (
    <Tabs
      className="min-h-0 flex-1 gap-0"
      onValueChange={(next: RecordSingleContacts2View) => onViewChange?.(next)}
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
                  alert: alerts?.money,
                  count: counts?.money,
                  id: 'money',
                  label: schemas.groups.money.title,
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
