import { ArrowClockwiseIcon, CloudWarningIcon } from '@phosphor-icons/react'
import { SidePanel } from '@tc96/patterns/side-panel/components/side-panel'
import { Badge } from '@tc96/primitives/badge'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Stack } from '@tc96/primitives/stack'
import type { ReactElement } from 'react'
import type { ConversationChannel } from '../shared/channels'
import { ContactAvatar } from '../shared/contact-avatar'
import type { ConversationListProps } from '../shared/conversation-list'
import { IconButton } from '../shared/icon-button'
import type { ConversationLabels, ConversationSummary } from '../shared/types'
import { PanelToggle } from './panel-toggle'
import type { PanelOpen } from './use-panel-open'

/** Width of the floating panel: a 40px button between its 16px paddings and its borders. */
const dockSize = 74
/** Gap the floating panel keeps from each edge of its parent, which also limits its width. */
const dockGap = 16

function DockConversation({
  channel,
  conversation,
  labels,
  onSelect,
  selected,
}: Readonly<{
  channel?: ConversationChannel
  conversation: ConversationSummary
  labels: ConversationLabels
  onSelect: () => void
  selected: boolean
}>): ReactElement {
  const { contact, unreadCount = 0 } = conversation
  const name = [
    contact.name,
    channel?.label,
    unreadCount > 0 ? labels.unread(unreadCount) : undefined,
  ]
    .filter(Boolean)
    .join(', ')
  return (
    <IconButton
      aria-current={selected ? 'true' : undefined}
      className="scroll-mt-14"
      label={name}
      onClick={onSelect}
      size="icon-xl"
      tooltip={contact.name}
      tooltipSide="right"
      variant={selected ? 'outline' : 'ghost'}
    >
      <ContactAvatar contact={contact} />
      {unreadCount > 0 ? (
        <Badge className="absolute -end-1 -top-1 rounded-full">
          {unreadCount}
        </Badge>
      ) : null}
      {channel?.mark ? (
        <img
          alt=""
          className="absolute end-0 bottom-0 size-3.5 rounded-full bg-popover"
          src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(channel.mark.svg)}`}
        />
      ) : null}
    </IconButton>
  )
}

function DockContent({
  activeId,
  channels,
  conversations,
  conversationsError = false,
  conversationsPending = false,
  labels,
  onConversationSelect,
  onConversationsRetry,
}: Readonly<ConversationListProps>): ReactElement | null {
  if (conversationsPending)
    return (
      <Stack
        align="center"
        aria-busy="true"
        aria-label={labels.listLoading}
        gap="4"
        render={<output />}
      >
        <Skeleton className="size-8 rounded-full" />
        <Skeleton className="size-8 rounded-full" />
        <Skeleton className="size-8 rounded-full" />
      </Stack>
    )

  if (conversationsError)
    return onConversationsRetry ? (
      <IconButton
        label={`${labels.listErrorTitle}. ${labels.retry}`}
        onClick={onConversationsRetry}
        size="icon-xl"
        tooltipSide="right"
      >
        <ArrowClockwiseIcon aria-hidden="true" />
      </IconButton>
    ) : (
      <CloudWarningIcon aria-label={labels.listErrorTitle} role="img" />
    )

  if (conversations.length === 0) return null

  return (
    <Stack aria-label={labels.title} gap="2" render={<ul />}>
      {conversations.map((conversation) => (
        <li key={conversation.id}>
          <DockConversation
            channel={channels[conversation.channel]}
            conversation={conversation}
            labels={labels}
            onSelect={() => onConversationSelect(conversation.id)}
            selected={conversation.id === activeId}
          />
        </li>
      ))}
    </Stack>
  )
}

/** The collapsed list: the avatars of the conversations in a floating panel, in a column of its own so the thread never sits under it. */
export function ConversationDock({
  expandLabel,
  list,
  panel,
}: Readonly<{
  expandLabel: string
  list: ConversationListProps
  panel: PanelOpen
}>): ReactElement {
  return (
    <div
      className="relative hidden shrink-0 @4xl/page-frame:block"
      style={{ width: dockSize + 2 * dockGap }}
    >
      <SidePanel defaultSize={dockSize} side="left" variant="floating">
        <Stack align="center" gap="2">
          <div className="sticky top-0 z-10 -mx-1 -mt-4 bg-popover px-1 pt-4 pb-1">
            <PanelToggle
              aria-expanded={false}
              label={expandLabel}
              onClick={panel.onToggle}
              ref={panel.controlRef}
              side="left"
              tooltipSide="right"
            />
          </div>
          <DockContent {...list} />
        </Stack>
      </SidePanel>
    </div>
  )
}
