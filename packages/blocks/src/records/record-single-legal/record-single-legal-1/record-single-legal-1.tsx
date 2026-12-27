'use client'

import type { ActivityEntry } from '@tc96/patterns/activity/core'
import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Button } from '@tc96/primitives/button'
import { Separator } from '@tc96/primitives/separator'
import { Tabs, TabsPanel } from '@tc96/primitives/tabs'
import { Text } from '@tc96/primitives/text'
import { useEffect, useRef } from 'react'
import { documentsGroup } from '../../shared/record-single/documents'
import {
  recordSingleParts,
  upcomingItems,
} from '../../shared/record-single/parts'
import { RecordSingleActivity } from '../../shared/record-single/record-single-activity'
import { RecordSingleAlertGroup } from '../../shared/record-single/record-single-alert-group'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import {
  RecordSingleTabs,
  RecordSingleTitle,
} from '../../shared/record-single/record-single-header'
import { defaultRecordSingleLegal1Labels } from './labels'
import { PublicationText } from './record-single-legal-1-publication'
import {
  type RecordSingleLegal1Schemas,
  recordSingleLegal1Schemas,
} from './schema-ui'
import type { RecordSingleLegal1Props, RecordSingleLegal1View } from './types'

type Entry = ActivityEntry<RecordSingleLegal1Schemas['activity']>

function showStart(element: HTMLElement | null) {
  if (!element) return
  const { top } = element.getBoundingClientRect()
  if (top < 0 || top > window.innerHeight)
    element.scrollIntoView({ block: 'start' })
}

/**
 * The page of one lawsuit of `legal-1`. The overview has the properties and, under a line, what the case is about, what waits for the user and the latest activity, with the documents and the money closed in the sidebar; each of them, the agenda and the activity open as pages of their own through `view` and `onViewChange`. The court and the team share one activity, and a publication opens beside it with its whole text and what it can become. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleLegal1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleLegal1Props>) {
  const schemas = (schemasProp ??
    recordSingleLegal1Schemas) as RecordSingleLegal1Schemas
  const {
    activities = [],
    alerts,
    className,
    counts,
    description,
    groups,
    onComment,
    onPublicationDecide,
    onPublicationOpen,
    onReply,
    onViewChange,
    pending = false,
    publication,
    publicationPending = false,
    recentActivities = [],
    title,
    viewer,
    view = 'overview',
  } = props
  const labels = { ...defaultRecordSingleLegal1Labels, ...props.labels }
  const reader = useRef<HTMLDivElement>(null)
  const opening = useRef(false)
  const publicationId = publication?.id

  useEffect(() => {
    if (!publicationId || !opening.current) return
    opening.current = false
    showStart(reader.current)
  }, [publicationId])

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
      propertiesLabel: labels.properties,
    },
  )
  const documents = documentsGroup(group('documents'))
  const open = (next: RecordSingleLegal1View) =>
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
            <RecordGroupView {...group('parties')} />
            <RecordGroupView {...group('lawsuit')} />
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
            renderTrailing={(entry: Entry) =>
              entry.kind === 'connector' &&
              entry.state === 'undecided' &&
              onPublicationOpen ? (
                <Button
                  aria-label={`${labels.decide}: ${entry.object}`}
                  onClick={() => {
                    onPublicationOpen(entry.id)
                    openActivity?.()
                  }}
                  size="sm"
                  variant="outline"
                >
                  {labels.decide}
                </Button>
              ) : undefined
            }
            schema={schemas.activity}
            viewer={viewer}
          />
        </div>
      </SingleShell>
    )
  }

  const undecided = activities.some(
    (entry) =>
      entry.kind === 'connector' &&
      entry.id === publication?.id &&
      entry.state === 'undecided',
  )
  const pages = {
    activity: {
      body: (
        <RecordSingleActivity
          {...feed}
          entries={activities}
          labels={labels}
          onComment={onComment}
          onReply={onReply}
          renderTrailing={(entry: Entry) => {
            if (entry.kind !== 'connector' || !onPublicationOpen) return
            const reading = entry.id === publication?.id
            return (
              <Button
                aria-label={`${reading ? labels.reading : labels.read}: ${entry.object}`}
                aria-pressed={reading}
                onClick={() => {
                  if (reading) showStart(reader.current)
                  else opening.current = true
                  onPublicationOpen(entry.id)
                }}
                size="sm"
                variant="outline"
              >
                {reading ? labels.reading : labels.read}
              </Button>
            )
          }}
          schema={schemas.activity}
          viewer={viewer}
        />
      ),
      sidebar:
        publication || publicationPending ? (
          <div className="flex flex-col gap-2" ref={reader}>
            <RecordGroupView
              collapsible={false}
              displayLabels={group('lawsuit').displayLabels}
              icons={icons}
              loading={publicationPending}
              locale={feed.locale}
              schema={{
                ...schemas.publication,
                title: publication?.title ?? schemas.publication.title,
              }}
              timeZone={feed.timeZone}
              value={
                publication && {
                  division: publication.division,
                  publishedAt: publication.publishedAt,
                  status: publication.status,
                }
              }
              variant="card"
            />
            <PublicationText
              labels={labels}
              onDecide={onPublicationDecide}
              pending={publicationPending}
              publication={publication}
              undecided={undecided}
            />
          </div>
        ) : undefined,
    },
    agenda: {
      body: <RecordGroupView {...group('agenda')} collapsible={false} />,
      sidebar: undefined,
    },
    documents: {
      body: (
        <RecordGroupView
          {...documents}
          collapsible={false}
          count={counts?.documents}
        />
      ),
      sidebar: undefined,
    },
    money: {
      body: (
        <>
          <RecordGroupView {...group('fees')} />
          <RecordGroupView {...group('installments')} />
        </>
      ),
      sidebar: (
        <div className="flex flex-col gap-2">
          <RecordGroupView {...group('expenses')} />
          <RecordGroupView {...group('refund')} />
          <RecordGroupView {...group('accountability')} />
        </div>
      ),
    },
  }
  const { body, sidebar } = pages[view]

  return (
    <Tabs
      className="min-h-0 flex-1 gap-0"
      onValueChange={(next: RecordSingleLegal1View) => onViewChange?.(next)}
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
                {
                  alert: alerts?.money,
                  count: counts?.money,
                  id: 'money',
                  label: schemas.groups.money.title,
                },
              ]}
            />
          </>
        }
        sidebar={sidebar}
        sidebarWhenNarrow={view === 'activity' ? 'top' : 'bottom'}
      >
        <TabsPanel className="flex flex-col gap-2" value={view}>
          {body}
        </TabsPanel>
      </SingleShell>
    </Tabs>
  )
}
