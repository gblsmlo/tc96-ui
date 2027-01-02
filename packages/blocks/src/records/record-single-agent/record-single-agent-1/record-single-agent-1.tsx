'use client'

import {
  ArrowSquareOutIcon,
  ChatCircleTextIcon,
  DotsThreeIcon,
  PencilSimpleIcon,
} from '@phosphor-icons/react'
import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupActionMenu } from '@tc96/patterns/records/record-group/composition/record-group-action-menu/record-group-action-menu'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/records/record-properties/composition/record-properties/record-properties'
import { Button } from '@tc96/primitives/button'
import { Separator } from '@tc96/primitives/separator'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Text } from '@tc96/primitives/text'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordGroupActivity } from '../../shared/record-group/record-group-activity'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleHeading } from '../../shared/record-single/record-single-heading'
import type { RecordSingleProps } from '../../shared/record-single/types'
import { recordSingleAgent1Icons } from './icons'
import { defaultRecordSingleAgent1Labels } from './labels'
import { RecordSingleAgent1Apps } from './record-single-agent-1-apps'
import {
  type RecordSingleAgent1Schemas,
  recordSingleAgent1Schemas,
} from './schema-ui'
import type { RecordSingleAgent1Props } from './types'

type SharedProps = RecordSingleProps<RecordSingleAgent1Schemas>

/**
 * The page of one AI agent. The header has the avatar, the name and the commands over the agent. The body has the status, who answers for it, its team and when it was created, then what the agent does, the conversation starters, each one a button that starts a conversation, and the recent runs, each with what started it, when, its status and how long it took. The sidebar has how it executes and its skills, MCP servers and apps, each app with its logo. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleAgent1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleAgent1Props>) {
  const schemas = (schemasProp ??
    recordSingleAgent1Schemas) as RecordSingleAgent1Schemas
  const {
    className,
    description,
    moreActions = [],
    onEdit,
    onMoreAction,
    onRunOpen,
    onStartConversation,
    pending = false,
    runs = [],
    starters = [],
  } = props
  const labels = { ...defaultRecordSingleAgent1Labels, ...props.labels }

  if (props.error && !pending) {
    return (
      <RecordSingleError
        className={className}
        labels={labels}
        onRetry={props.onRetry}
      />
    )
  }

  const { feed, group, heading, icons, properties, shell } = recordSingleParts(
    schemas,
    {
      ...props,
      activityLoadingMore: props.runsLoadingMore,
      icons: { ...recordSingleAgent1Icons, ...props.icons },
      onActivityLoadMore: props.onRunsLoadMore,
      onAdd: props.onAdd as SharedProps['onAdd'],
      onGroupsChange: props.onGroupsChange as SharedProps['onGroupsChange'],
      onItemOpen: props.onItemOpen as SharedProps['onItemOpen'],
      labels,
    },
  )

  return (
    <SingleShell
      {...shell}
      header={
        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-0 flex-1 basis-64">
            <RecordSingleHeading {...heading} avatar onMoreAction={undefined} />
          </div>
          {pending ||
          !(onEdit || onMoreAction || onStartConversation) ? null : (
            <div className="flex flex-wrap items-center gap-2">
              {onEdit ? (
                <Button onClick={onEdit} size="sm" variant="outline">
                  <PencilSimpleIcon aria-hidden="true" />
                  {labels.edit}
                </Button>
              ) : null}
              {onStartConversation ? (
                <Button onClick={() => onStartConversation()} size="sm">
                  <ChatCircleTextIcon aria-hidden="true" />
                  {labels.startConversation}
                </Button>
              ) : null}
              {onMoreAction ? (
                <RecordGroupActionMenu
                  icon={DotsThreeIcon}
                  items={moreActions.map((action) => ({
                    ...action,
                    icon: action.icon ? icons[action.icon] : undefined,
                  }))}
                  label={labels.moreActions}
                  onSelect={onMoreAction}
                />
              ) : null}
            </div>
          )}
        </div>
      }
      sidebar={
        <>
          <RecordGroupView {...group('execution')} />
          <RecordGroupView {...group('skills')} />
          <RecordGroupView {...group('mcpServers')} />
          <RecordSingleAgent1Apps
            {...group('apps')}
            apps={props.groups?.apps}
          />
        </>
      }
    >
      <RecordProperties {...properties} labelIcons={false} variant="plain" />
      <Separator />
      {pending ? <Skeleton className="h-16 w-full" /> : null}
      {description && !pending ? (
        <Text leading="relaxed" render={<p />}>
          {description}
        </Text>
      ) : null}
      <SingleShellSections>
        <RecordGroupView
          {...group('starters')}
          chevron="start"
          count={false}
          onItemOpen={onStartConversation}
          value={starters.map((starter) => ({ id: starter, title: starter }))}
          variant="plain"
        />
        <RecordGroupActivity
          {...feed}
          defaultOpen
          entries={
            pending
              ? []
              : runs.map((run) => ({
                  at: run.at,
                  body: run.result,
                  connector: run.trigger,
                  detail: run.duration,
                  id: run.id,
                  kind: 'connector' as const,
                  object: run.title,
                  state: run.status,
                  verb: labels.runStarted,
                }))
          }
          entryActions={
            onRunOpen
              ? () => [
                  {
                    icon: ArrowSquareOutIcon,
                    id: 'open',
                    label: labels.openRun,
                  },
                ]
              : undefined
          }
          onEntryAction={onRunOpen ? ({ id }) => onRunOpen(id) : undefined}
        />
      </SingleShellSections>
    </SingleShell>
  )
}
