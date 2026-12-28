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
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'
import type { ConversationChannel } from './channels'
import { ContactAvatar } from './contact-avatar'
import { IconButton } from './icon-button'
import type {
  ConversationSummary,
  ConversationLabels,
  ConversationInboxProps,
} from './types'

/** The row over the thread: who the conversation is with, then its commands. */
export function ConversationHeader({
  children,
  narrowOnly = false,
  pending = false,
}: Readonly<{
  children: ReactNode
  /** Hides the row where the list has a column of its own, when it holds nothing but the way to the list. */
  narrowOnly?: boolean
  /** Only a skeleton is inside, so the row says nothing to assistive technology. */
  pending?: boolean
}>): ReactElement {
  return (
    <Stack
      align="center"
      aria-hidden={pending || undefined}
      className={cn(
        'shrink-0 border-b px-4 py-3',
        narrowOnly && '@4xl/page-frame:hidden',
      )}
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
        <Stack
          align="center"
          className="gap-y-0 @lg/page-frame:flex-nowrap"
          direction="row"
          wrap
        >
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
  const ClosingIcon = closed ? ArrowCounterClockwiseIcon : CheckIcon
  const closingLabel = closed ? labels.reopen : labels.resolve
  const closing = {
    disabled,
    onClick: () => onClosedChange?.(!closed),
    variant: closed ? 'outline' : 'default',
  } as const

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
        <>
          <IconButton
            {...closing}
            className="@lg/page-frame:hidden"
            label={closingLabel}
            size="icon-sm"
          >
            <ClosingIcon aria-hidden="true" />
          </IconButton>
          <Button
            {...closing}
            className="hidden @lg/page-frame:inline-flex"
            size="sm"
          >
            <ClosingIcon aria-hidden="true" />
            {closingLabel}
          </Button>
        </>
      ) : null}
    </>
  )
}
