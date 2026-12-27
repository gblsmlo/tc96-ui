import {
  ArrowCounterClockwiseIcon,
  CheckIcon,
  DotsThreeIcon,
  SidebarSimpleIcon,
} from '@phosphor-icons/react'
import { RecordGroupActionMenu } from '@tc96/patterns/record-group/composition/record-group-action-menu/record-group-action-menu'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Button } from '@tc96/primitives/button'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import type { ReactElement } from 'react'
import type { CustomerConversation1Channel } from './channels'
import { ContactAvatar } from './contact-avatar'
import type {
  CustomerConversation1Conversation,
  CustomerConversation1Labels,
  CustomerConversation1Props,
} from './types'

const rowClassName = 'shrink-0 border-b px-4 py-3'

/** The header in its shape while the conversation it names is not known yet. */
export function ConversationHeaderSkeleton(): ReactElement {
  return (
    <Stack
      align="center"
      aria-hidden="true"
      className={rowClassName}
      direction="row"
      gap="3"
    >
      <Skeleton className="size-10 rounded-full" />
      <Stack>
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-24" />
      </Stack>
    </Stack>
  )
}

/** Who the conversation is with, through which inbox, and its commands. */
export function ConversationHeader({
  channel,
  conversation,
  disabled,
  labels,
  moreActions = [],
  onClosedChange,
  onDetailsOpen,
  onMoreAction,
  titleId,
}: Readonly<
  Pick<
    CustomerConversation1Props,
    'moreActions' | 'onClosedChange' | 'onMoreAction'
  > & {
    channel?: CustomerConversation1Channel
    conversation: CustomerConversation1Conversation
    disabled: boolean
    labels: CustomerConversation1Labels
    onDetailsOpen: () => void
    titleId: string
  }
>): ReactElement {
  const { closed = false, contact, inbox } = conversation
  return (
    <Stack
      align="center"
      className={rowClassName}
      direction="row"
      gap="3"
      render={<header />}
    >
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
      <Stack align="center" className="shrink-0" direction="row" gap="1">
        <Button
          aria-label={labels.details}
          className="@6xl/page-frame:hidden"
          onClick={onDetailsOpen}
          size="icon-sm"
          variant="ghost"
        >
          <SidebarSimpleIcon aria-hidden="true" mirrored />
        </Button>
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
      </Stack>
    </Stack>
  )
}
