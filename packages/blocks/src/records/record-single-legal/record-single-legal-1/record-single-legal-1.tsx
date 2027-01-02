'use client'

import type { ActivityEntry } from '@tc96/patterns/activity/core'
import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/records/record-properties/composition/record-properties/record-properties'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordGroupActivity } from '../../shared/record-group/record-group-activity'
import { RecordSingleAttention } from '../../shared/record-single/record-single-attention'
import { RecordGroupFiles } from '../../shared/record-group/record-group-files'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleTitle } from '../../shared/record-single/record-single-header'
import { defaultRecordSingleLegal1Labels } from './labels'
import { PublicationDialog } from './record-single-legal-1-publication'
import {
  type RecordSingleLegal1Schemas,
  recordSingleLegal1Schemas,
} from './schema-ui'
import type {
  RecordSingleLegal1Decision,
  RecordSingleLegal1Props,
} from './types'

type Entry = ActivityEntry<RecordSingleLegal1Schemas['activity']>

const decisionIcons: Readonly<Record<RecordSingleLegal1Decision, string>> = {
  deadline: 'deadline',
  hearing: 'schedule',
  task: 'status',
  history: 'history',
}

/**
 * The page of one lawsuit of `legal-1`, whole on one screen. It has the properties and, under a line, what the case is about, what waits for the user and the activity, with the documents and the money closed in the sidebar. The court and the team share one activity, newest first, with only what is new counted in its title and its grouping and sort in the menu of its header; more of it loads in place through `onActivityLoadMore`, and a publication shows its whole text there, with what it can become in its menu. `publication` opens the same text in a dialog that creates its deadline. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleLegal1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleLegal1Props>) {
  const schemas = (schemasProp ??
    recordSingleLegal1Schemas) as RecordSingleLegal1Schemas
  const {
    className,
    description,
    onPublicationClose,
    onPublicationDecide,
    pending = false,
    publication,
    publicationPending = false,
  } = props
  const labels = { ...defaultRecordSingleLegal1Labels, ...props.labels }

  if (props.error && !pending) {
    return (
      <RecordSingleError
        className={className}
        labels={labels}
        onRetry={props.onRetry}
      />
    )
  }

  const { attention, feed, group, heading, icons, properties, shell } =
    recordSingleParts(schemas, {
      ...props,
      labels,
    })
  const decisions = (
    Object.keys(decisionIcons) as RecordSingleLegal1Decision[]
  ).map((id) => ({
    icon: icons[decisionIcons[id]],
    id,
    label: labels.decisions[id],
  }))
  return (
    <SingleShell
      {...shell}
      header={<RecordSingleTitle {...heading} />}
      sidebar={
        <>
          <RecordGroupFiles
            {...group('documents')}
            viewAllLabel={labels.viewAll}
          />
          <RecordGroupView {...group('money')} defaultOpen={false} />
          <RecordGroupView {...group('parties')} />
          <RecordGroupView {...group('lawsuit')} />
          <RecordGroupView {...group('record')} defaultOpen={false} />
        </>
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
        <RecordSingleAttention {...attention} />
        <RecordGroupActivity
          {...feed}
          entryActions={(entry: Entry) =>
            onPublicationDecide &&
            entry.kind === 'connector' &&
            entry.state === 'undecided'
              ? decisions
              : undefined
          }
          onEntryAction={({ id }: Entry, decision, { trigger }) => {
            // The menu leaves with the decision, and the focus would leave with it.
            trigger
              ?.closest<HTMLElement>('[data-slot=activity]')
              ?.focus({ preventScroll: true })
            onPublicationDecide?.(id, decision as RecordSingleLegal1Decision)
          }}
        />
      </SingleShellSections>
      <PublicationDialog
        labels={labels}
        locale={feed.locale}
        onClose={onPublicationClose}
        onDecide={onPublicationDecide}
        pending={publicationPending}
        publication={publication}
      />
    </SingleShell>
  )
}
