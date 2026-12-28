'use client'

import {
  ArrowSquareOutIcon,
  ChatCircleTextIcon,
  DotsThreeIcon,
  PencilSimpleIcon,
} from '@phosphor-icons/react'
import { SingleShell } from '@tc96/patterns/page/composition/single-shell/single-shell'
import { SingleShellSections } from '@tc96/patterns/page/composition/single-shell-sections/single-shell-sections'
import { RecordGroupActionMenu } from '@tc96/patterns/record-group/composition/record-group-action-menu/record-group-action-menu'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { Button } from '@tc96/primitives/button'
import { Separator } from '@tc96/primitives/separator'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Text } from '@tc96/primitives/text'
import { recordSingleParts } from '../../shared/record-single/parts'
import { RecordSingleActivity } from '../../shared/record-single/record-single-activity'
import { RecordSingleError } from '../../shared/record-single/record-single-error'
import { RecordSingleHeading } from '../../shared/record-single/record-single-heading'
import type { RecordSingleProps } from '../../shared/record-single/types'
import { recordSingleAgents1Icons } from './icons'
import { defaultRecordSingleAgents1Labels } from './labels'
import { RecordSingleAgents1Apps } from './record-single-agents-1-apps'
import {
  type RecordSingleAgents1Schemas,
  recordSingleAgents1Schemas,
} from './schema-ui'
import type { RecordSingleAgents1Props } from './types'

type SharedProps = RecordSingleProps<RecordSingleAgents1Schemas>

/**
 * The page of one AI agent. The header has the avatar, the name and the commands over the agent. The body has the status, who answers for it, its team and when it was created, then what the agent does, the conversation starters, each one a button that starts a conversation, and the recent runs, each with what started it, when, its status and how long it took. The sidebar has how it executes and its skills, MCP servers and apps, each app with its logo. It never fetches; `pending`, then `error`, take precedence.
 */
export function RecordSingleAgents1({
  schemas: schemasProp,
  ...props
}: Readonly<RecordSingleAgents1Props>) {
  const schemas = (schemasProp ??
    recordSingleAgents1Schemas) as RecordSingleAgents1Schemas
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
  const labels = { ...defaultRecordSingleAgents1Labels, ...props.labels }

  if (props.error && !pending) {
    return (
      <RecordSingleError
        className={className}
        labels={labels}
        onRetry={props.onRetry}
      />
    )
  }

  const { feed, group, icons, properties } = recordSingleParts(schemas, {
    ...props,
    activityLoadingMore: props.runsLoadingMore,
    icons: { ...recordSingleAgents1Icons, ...props.icons },
    onActivityLoadMore: props.onRunsLoadMore,
    onAdd: props.onAdd as SharedProps['onAdd'],
    onGroupsChange: props.onGroupsChange as SharedProps['onGroupsChange'],
    onItemOpen: props.onItemOpen as SharedProps['onItemOpen'],
    propertiesLabel: labels.properties,
  })

  return (
    <SingleShell
      className={className}
      header={
        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-0 flex-1 basis-64">
            <RecordSingleHeading
              avatar
              icons={icons}
              imageUrl={props.imageUrl}
              labels={labels}
              pending={pending}
              subtitle={props.subtitle}
              title={props.title}
            />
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
        <div className="flex flex-col gap-2">
          <RecordGroupView {...group('execution')} />
          <RecordGroupView {...group('skills')} />
          <RecordGroupView {...group('mcpServers')} />
          <RecordSingleAgents1Apps
            {...group('apps')}
            apps={props.groups?.apps}
          />
        </div>
      }
    >
      <RecordProperties {...properties} labelIcons={false} variant="badge" />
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
        <RecordSingleActivity
          {...feed}
          collapsible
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
          foldUpdates={false}
          labels={labels}
          onEntryAction={onRunOpen ? ({ id }) => onRunOpen(id) : undefined}
          schema={schemas.activity}
        />
      </SingleShellSections>
    </SingleShell>
  )
}
