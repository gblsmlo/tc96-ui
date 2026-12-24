import {
  ChatsIcon,
  CheckIcon,
  ChecksIcon,
  CloudWarningIcon,
  ShieldSlashIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import { ChatCollapsibleMessage } from '@tc96/patterns/chat/conversation/chat-collapsible-message'
import {
  ChatConversation,
  type ChatConversationProps,
} from '@tc96/patterns/chat/conversation/chat-conversation'
import { ChatDatePill } from '@tc96/patterns/chat/conversation/chat-date-pill'
import {
  ChatDeliveryIndicator,
  type ChatDeliveryIndicatorProps,
} from '@tc96/patterns/chat/conversation/chat-delivery-indicator'
import {
  type ChatMemberEntry,
  ChatMemberSection,
} from '@tc96/patterns/chat/conversation/chat-members'
import { ChatMessage } from '@tc96/patterns/chat/conversation/chat-message'
import { ChatMessageActionToolbar } from '@tc96/patterns/chat/conversation/chat-message-actions'
import { ChatMessageBubble } from '@tc96/patterns/chat/conversation/chat-message-bubble'
import { ChatMessageInfo } from '@tc96/patterns/chat/conversation/chat-message-info'
import { ChatMessageText } from '@tc96/patterns/chat/conversation/chat-message-text'
import { ChatReactionChip } from '@tc96/patterns/chat/conversation/chat-reaction-chip'
import { ChatReactionPicker } from '@tc96/patterns/chat/conversation/chat-reaction-picker'
import { ChatReplyReference } from '@tc96/patterns/chat/conversation/chat-reply-reference'
import {
  ChatEmptyState,
  ChatLoadingState,
  ChatStatusBar,
} from '@tc96/patterns/chat/conversation/chat-states'
import { ChatTypingIndicator } from '@tc96/patterns/chat/conversation/chat-typing-indicator'
import { ChatUnreadDivider } from '@tc96/patterns/chat/conversation/chat-unread-divider'
import { useChatScroll } from '@tc96/patterns/chat/conversation/hooks/use-chat-scroll'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { MenuItem } from '@tc96/primitives/menu'

type DeliveryStatus = ChatDeliveryIndicatorProps['status']

export interface ConversationStoryArgs {
  actions: boolean
  content: keyof typeof contents
  delivery: DeliveryStatus
  offline: boolean
  reactions: boolean
  typing: boolean
  unread: boolean
}

export const conversationArgs: ConversationStoryArgs = {
  actions: true,
  content: 'messages',
  delivery: 'read',
  offline: false,
  reactions: true,
  typing: false,
  unread: true,
}

export const reactionOptions = [
  { emoji: '👍', label: 'Thumbs up' },
  { emoji: '❤️', label: 'Heart' },
  { emoji: '😂', label: 'Laughing' },
  { emoji: '🎉', label: 'Party' },
] as const

const deliveryLabels: Record<DeliveryStatus, string> = {
  delivered: 'Delivered',
  failed: 'Not delivered',
  read: 'Read',
  sending: 'Sending',
  sent: 'Sent',
}

export const longText = [
  '@Jordan here is the full walkthrough.',
  ...Array.from(
    { length: 6 },
    (_, index) =>
      `Section ${index + 1}: the onboarding flow asks for the workspace name, then invites the team and finally connects the calendar. Each step keeps the previous answers so nobody types twice.`,
  ),
].join('\n\n')

export const PersonAvatar = ({ name }: Readonly<{ name: string }>) => (
  <Avatar aria-hidden="true">
    <AvatarFallback>{name.charAt(0)}</AvatarFallback>
  </Avatar>
)

export const MessageFrame: Decorator = (Story) => (
  <div className="w-96 max-w-full pt-16">
    <Story />
  </div>
)

const MessageActions = ({
  side,
}: Readonly<{ side: 'incoming' | 'outgoing' }>) => (
  <ChatMessageActionToolbar
    menuChildren={<MenuItem>Copy text</MenuItem>}
    moreLabel="More actions"
    moreTooltip="More"
    onReply={() => {}}
    reactionPicker={(toolbarRef) => (
      <ChatReactionPicker
        inToolbar
        onSelect={() => {}}
        options={reactionOptions}
        popupAlign={side === 'incoming' ? 'end' : 'start'}
        popupAnchor={toolbarRef}
        popupLabel="Reactions"
        selectedEmojis={[]}
        triggerLabel="Add reaction"
        triggerTooltip="React"
      />
    )}
    replyLabel="Reply"
    replyTooltip="Reply"
    side={side}
    toolbarLabel="Message actions"
  />
)

const Messages = ({
  actions,
  delivery,
  reactions,
  typing,
  unread,
}: Readonly<ConversationStoryArgs>) => (
  <div className="space-y-1">
    <ChatDatePill>Yesterday</ChatDatePill>
    <ChatMessage
      actions={actions ? <MessageActions side="incoming" /> : undefined}
      author="Casey"
      avatar={<PersonAvatar name="Casey" />}
      side="incoming"
    >
      Can you review the onboarding copy before Friday?
    </ChatMessage>
    <ChatMessage
      actions={actions ? <MessageActions side="incoming" /> : undefined}
      author="Casey"
      avatar={<PersonAvatar name="Casey" />}
      grouped
      reactions={
        reactions ? (
          <ChatReactionChip
            count={2}
            emoji="🎉"
            label="Party, 2"
            onClick={() => {}}
            reactorContent={<p className="m-0 p-1 text-sm">Jordan, Sam</p>}
            reactorLabel="Reacted with Party"
            selected={false}
          />
        ) : undefined
      }
      side="incoming"
    >
      <ChatMessageText
        mentions={['Jordan']}
        text="@Jordan can take the pricing section."
      />
    </ChatMessage>
    {unread ? <ChatUnreadDivider>1 unread message</ChatUnreadDivider> : null}
    <ChatMessage
      actions={actions ? <MessageActions side="outgoing" /> : undefined}
      className="pt-3"
      footer={
        <>
          <span>09:42</span>
          <ChatDeliveryIndicator
            label={deliveryLabels[delivery]}
            status={delivery}
          />
        </>
      }
      side="outgoing"
    >
      Sure, I will send notes tomorrow morning.
    </ChatMessage>
    <ChatTypingIndicator label="Casey is typing…" visible={typing} />
  </div>
)

const contents = {
  empty: () => (
    <ChatEmptyState
      description="Join to read the history and send messages."
      icon={<ChatsIcon aria-hidden="true" />}
      title="Product launch"
    >
      <Button>Join conversation</Button>
    </ChatEmptyState>
  ),
  failed: () => (
    <ChatEmptyState
      description="The messages could not be loaded."
      icon={<CloudWarningIcon aria-hidden="true" />}
      title="History unavailable"
    >
      <Button variant="outline">Retry</Button>
    </ChatEmptyState>
  ),
  loading: () => <ChatLoadingState label="Loading messages" />,
  messages: Messages,
  'no-permission': () => (
    <ChatEmptyState
      description="You no longer have access to this conversation."
      icon={<ShieldSlashIcon aria-hidden="true" />}
      title="Access removed"
    />
  ),
}

export const conversationArgTypes = {
  content: { control: 'select', options: Object.keys(contents) },
  delivery: { control: 'select', options: Object.keys(deliveryLabels) },
} as const

export const Conversation = ({
  itemCount,
  ...props
}: Readonly<
  Omit<ChatConversationProps, 'jumpLabel' | 'label' | 'scroll'> & {
    itemCount: number
  }
>) => (
  <ChatConversation
    {...props}
    jumpLabel="Jump to latest"
    label="Product launch"
    scroll={useChatScroll({ itemCount })}
  />
)

export const ConversationFrame: Decorator = (Story) => (
  <div className="flex h-96 w-full max-w-md flex-col overflow-hidden rounded-xl border bg-popover">
    <Story />
  </div>
)

export const ComposedConversation = (args: Readonly<ConversationStoryArgs>) => {
  const Content = contents[args.content]
  return (
    <>
      <Conversation itemCount={3} key={args.content}>
        <Content {...args} />
      </Conversation>
      {args.offline ? (
        <ChatStatusBar
          action={
            <Button size="sm" variant="outline">
              Reconnect
            </Button>
          }
          description="Messages you send will wait until the connection is back."
          title="Offline"
        />
      ) : null}
    </>
  )
}

const person = (
  name: string,
  extra: Partial<ChatMemberEntry> = {},
): ChatMemberEntry => ({
  avatar: <PersonAvatar name={name} />,
  id: name,
  name,
  ...extra,
})

const removable = (name: string, extra?: Partial<ChatMemberEntry>) =>
  person(name, {
    action: (
      <Button aria-label={`Remove ${name}`} size="sm" variant="ghost">
        Remove
      </Button>
    ),
    ...extra,
  })

export const Members = () => (
  <ChatMemberSection
    heading="Members · 3"
    label="Members"
    members={[
      removable('Casey', { badges: <Badge variant="outline">Owner</Badge> }),
      removable('Jordan'),
      removable('Sam', { dimmed: true }),
    ]}
  />
)

export const SentMessageInfo = () => (
  <ChatMessageInfo
    groups={[
      {
        icon: <ChecksIcon aria-hidden="true" className="size-3.5" />,
        id: 'read',
        label: 'Read by',
        members: [person('Casey')],
      },
      {
        icon: <CheckIcon aria-hidden="true" className="size-3.5" />,
        id: 'delivered',
        label: 'Delivered to',
        members: [person('Jordan'), person('Sam')],
      },
    ]}
    message={
      <ChatMessageBubble side="outgoing">
        <ChatMessageText text="The new onboarding flow ships on Friday." />
      </ChatMessageBubble>
    }
    metadata="Today, 09:42"
  />
)

export const ReplyToAMessage = () => (
  <ChatMessage
    author="Casey"
    avatar={<PersonAvatar name="Casey" />}
    side="incoming"
  >
    <ChatReplyReference
      author="Jordan"
      preview="Can you review the onboarding copy before Friday?"
    />
    <ChatMessageText text="Notes are in the doc." />
  </ChatMessage>
)

export const LongMessage = () => (
  <ChatMessage
    author="Casey"
    avatar={<PersonAvatar name="Casey" />}
    side="incoming"
  >
    <ChatCollapsibleMessage
      renderText={(text) => (
        <ChatMessageText mentions={['Jordan']} text={text} />
      )}
      showLessLabel="Show less"
      showMoreLabel="Show more"
      side="incoming"
      text={longText}
    />
  </ChatMessage>
)

export const DeletedMessage = () => (
  <ChatMessage
    author="Casey"
    avatar={<PersonAvatar name="Casey" />}
    bubble={false}
    side="incoming"
  >
    <p className="m-0 text-muted-foreground text-sm italic">
      This message was deleted.
    </p>
  </ChatMessage>
)
