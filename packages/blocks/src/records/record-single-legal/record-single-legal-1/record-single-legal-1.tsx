'use client'

import type { ActivityEntry } from '@tc96/patterns/activity/core'
import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Button } from '@tc96/primitives/button'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import { useEffect, useRef } from 'react'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleActivity } from '../../shared/record-single/record-single-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordSingleDocuments } from '../../shared/record-single/record-single-documents'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleTitle } from '../../shared/record-single/record-single-header'
import { defaultRecordSingleLegal1Labels } from './labels'
import { PublicationText } from './record-single-legal-1-publication'
import {
  type RecordSingleLegal1Schemas,
  recordSingleLegal1Schemas,
} from './schema-ui'
import type { RecordSingleLegal1Props } from './types'

type Entry = ActivityEntry<RecordSingleLegal1Schemas['activity']>

function showStart(element: HTMLElement | null) {
  if (!element) return
  const { top } = element.getBoundingClientRect()
  if (top < 0 || top > window.innerHeight)
    element.scrollIntoView({ block: 'start' })
}

/**
 * The page of one lawsuit of `legal-1`, whole on one screen. It has the properties and, under a line, what the case is about, what waits for the user and the activity, with the documents and the money closed in the sidebar. The court and the team share one activity, newest first, with only what is new counted in its title and its grouping and sort in the menu of its header; more of it loads in place through `onActivityLoadMore`, and a publication opens at the top of the sidebar with its whole text and what it can become. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleLegal1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleLegal1Props>) {
  const schemas = (schemasProp ??
    recordSingleLegal1Schemas) as RecordSingleLegal1Schemas
  const {
    activities = [],
    className,
    description,
    onComment,
    onPublicationClose,
    onPublicationDecide,
    onPublicationOpen,
    onReply,
    pending = false,
    publication,
    publicationPending = false,
    title,
    viewer,
  } = props
  const labels = { ...defaultRecordSingleLegal1Labels, ...props.labels }
  const reader = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLElement>(null)
  const publicationId = publication?.id
  const shownId = useRef(publicationId)

  useEffect(() => {
    if (publicationId === shownId.current) return
    shownId.current = publicationId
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
  const undecided = activities.some(
    (entry) =>
      entry.kind === 'connector' &&
      entry.id === publication?.id &&
      entry.state === 'undecided',
  )
  const publicationActions = (entry: Entry) => {
    if (entry.kind !== 'connector' || !onPublicationOpen) return undefined
    const decide = entry.state === 'undecided'
    return [
      {
        icon: decide ? icons.action : icons.publication,
        id: decide ? 'decide' : 'read',
        label:
          entry.id === publicationId
            ? labels.reading
            : decide
              ? labels.decide
              : labels.read,
      },
    ]
  }
  const heading = (
    <RecordSingleTitle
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
          {publication || publicationPending ? (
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
                footer={
                  onPublicationClose ? (
                    <Button
                      onClick={() => {
                        trigger.current?.focus()
                        onPublicationClose()
                      }}
                      size="sm"
                      variant="secondary"
                    >
                      {labels.closePublication}
                    </Button>
                  ) : undefined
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
          ) : null}
          <RecordSingleDocuments
            {...group('documents')}
            viewAllLabel={labels.viewAll}
          />
          <RecordGroupView {...group('money')} defaultOpen={false} />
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
          collapsible
          count={undefined}
          defaultOpen={false}
          entries={activities}
          entryActions={publicationActions}
          foldUpdates={false}
          labels={labels}
          onComment={onComment}
          onEntryAction={({ id }: Entry, _action, details) => {
            trigger.current = details.trigger
            if (id === publicationId) showStart(reader.current)
            onPublicationOpen?.(id)
          }}
          onReply={onReply}
          schema={schemas.activity}
          viewer={viewer}
        />
      </div>
    </SingleShell>
  )
}
