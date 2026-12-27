import {
  ArrowCounterClockwiseIcon,
  CheckIcon,
  DotsThreeIcon,
} from '@phosphor-icons/react'
import { RecordGroupActionMenu } from '@tc96/patterns/record-group/composition/record-group-action-menu/record-group-action-menu'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Button } from '@tc96/primitives/button'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import type { ReactElement, ReactNode } from 'react'
import type { ConversationChannel } from './channels'
import { ContactAvatar } from './contact-avatar'
import type {
  ConversationSummary,
  ConversationLabels,
  ConversationInboxProps,
} from './types'

/** The row over the thread: who the conversation is with, then its commands. */
export function ConversationHeader({
  children,
  pending = false,
}: Readonly<{
  children: ReactNode
  /** Only a skeleton is inside, so the row says nothing to assistive technology. */
  pending?: boolean
}>): ReactElement {
  return (
    <Stack
      align="center"
      aria-hidden={pending || undefined}
      className="shrink-0 border-b px-4 py-3"
      direction="row"
      gap="3"
      render={pending ? undefined : <header />}
    >
      {children}
    </Stack>
  )
}

/** The contact in its shape while the conversation is not known yet. */
export function ConversationIdentitySkeleton(): ReactElement {
  return (
    <>
      <Skeleton className="size-10 rounded-full" />
      <Stack>
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-24" />
      </Stack>
    </>
  )
}

/** Who the conversation is with, and through which inbox. */
export function ConversationIdentity({
  channel,
  conversation,
  labels,
  titleId,
}: Readonly<{
  channel?: ConversationChannel
  conversation: ConversationSummary
  labels: ConversationLabels
  titleId: string
}>): ReactElement {
  const { closed, contact, inbox } = conversation
  return (
    <>
      <ContactAvatar contact={contact} size="lg" />
      <div className="min-w-0 flex-1">
        <Stack align="center" direction="row">
          <Text
            id={titleId}
            render={<h2 />}
            size="base"
            truncate
            weight="semibold"
          >
            {contact.name}
          </Text>
          {closed ? (
            <StatusBadge status="success">{labels.closed}</StatusBadge>
          ) : null}
        </Stack>
        <Stack align="center" direction="row" gap="1">
          {channel?.mark ? (
            <img
              alt={channel.label}
              className="size-3.5 shrink-0"
              src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(channel.mark.svg)}`}
            />
          ) : null}
          <Text foreground="muted" size="sm" truncate>
            {inbox}
          </Text>
        </Stack>
      </div>
    </>
  )
}

export type ConversationCommandsProps = Pick<
  ConversationInboxProps,
  'moreActions' | 'onClosedChange' | 'onMoreAction'
> & {
  closed: boolean
  disabled: boolean
  labels: ConversationLabels
}

/** The menu of the conversation and its main command, which resolves or reopens it. */
export function ConversationCommands({
  closed,
  disabled,
  labels,
  moreActions = [],
  onClosedChange,
  onMoreAction,
}: Readonly<ConversationCommandsProps>): ReactElement {
  return (
    <>
      {onMoreAction ? (
        <RecordGroupActionMenu
          disabled={disabled}
          icon={DotsThreeIcon}
          items={moreActions}
          label={labels.moreActions}
          onSelect={onMoreAction}
        />
      ) : null}
      {onClosedChange ? (
        <Button
          disabled={disabled}
          onClick={() => onClosedChange(!closed)}
          size="sm"
          variant={closed ? 'outline' : 'default'}
        >
          {closed ? (
            <ArrowCounterClockwiseIcon aria-hidden="true" />
          ) : (
            <CheckIcon aria-hidden="true" />
          )}
          {closed ? labels.reopen : labels.resolve}
        </Button>
      ) : null}
    </>
  )
}
