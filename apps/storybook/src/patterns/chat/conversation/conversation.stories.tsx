import { ChatConversation } from '@tc96/patterns/chat/conversation/chat-conversation'
import { ChatCollapsibleMessage } from '@tc96/patterns/chat/conversation/chat-collapsible-message'
import { ChatDatePill } from '@tc96/patterns/chat/conversation/chat-date-pill'
import { ChatDeliveryIndicator } from '@tc96/patterns/chat/conversation/chat-delivery-indicator'
import { ChatMemberSection } from '@tc96/patterns/chat/conversation/chat-members'
import { ChatMessage } from '@tc96/patterns/chat/conversation/chat-message'
import { ChatMessageActionToolbar } from '@tc96/patterns/chat/conversation/chat-message-actions'
import { ChatMessageInfo } from '@tc96/patterns/chat/conversation/chat-message-info'
import { ChatMessageText } from '@tc96/patterns/chat/conversation/chat-message-text'
import { ChatReactionChip } from '@tc96/patterns/chat/conversation/chat-reaction-chip'
import { ChatReactionPicker } from '@tc96/patterns/chat/conversation/chat-reaction-picker'
import { ChatReplyPreview } from '@tc96/patterns/chat/conversation/chat-reply-preview'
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
import { MenuItem } from '@tc96/primitives/menu'
import type { UsageDocsParameters } from '../../../../.storybook/docs-page.tsx'
import preview from '../../../../.storybook/preview'
import { ConversationFrame, reactionOptions } from './conversation-fixtures'

const usage = `
import { ChatConversation, ChatMessage, useChatScroll } from '@acme/patterns'
import {
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerSubmit,
  getComposerText,
} from '@acme/ui/composer'

const scroll = useChatScroll({ itemCount: messages.length })

<ChatConversation jumpLabel="Jump to latest" label="Conversation" scroll={scroll}>
  {messages.map((message) => (
    <ChatMessage
      author={message.author}
      avatar={<Avatar aria-hidden="true">…</Avatar>}
      footer={message.time}
      key={message.id}
      side={message.own ? 'outgoing' : 'incoming'}
    >
      {message.text}
    </ChatMessage>
  ))}
</ChatConversation>
<Composer
  onSubmit={(value) => {
    scroll.atBottomRef.current = true
    send(getComposerText(value).trim())
  }}
  onValueChange={setDraft}
  submitOnEnter="desktop"
  value={draft}
>
  <ComposerInput aria-label="Message" render={<textarea />} />
  <ComposerActions>
    <ComposerActionGroup align="end">
      <ComposerSubmit render={<Button aria-label="Send message" size="icon" />} />
    </ComposerActionGroup>
  </ComposerActions>
</Composer>
`

const docs = {
  api: [
    {
      description:
        'Scroll viewport of the timeline, a labeled `role="log"`. Takes the `useChatScroll` controller, the `label` and the `jumpLabel` of the jump to latest button. `overlay` holds the reply preview and `inactive` makes the timeline inert under it; `live="off"` when the consumer announces new messages itself.',
      name: 'ChatConversation',
    },
    {
      description:
        'Scroll controller for one conversation: `itemCount`, `layoutKey`, `active`, `paused` and `onReachEnd`. Set `atBottomRef.current = true` before appending an own message and call `resetScroll` when the room changes.',
      name: 'useChatScroll',
    },
    {
      description:
        'One incoming or outgoing row. `side` and `children` are required; `author`, `avatar`, `actions`, `reactions` and `footer` are slots. `avatarAlign="author"` lines the avatar up with the author instead of the content, `grouped` hides the repeated author and avatar, `bubble={false}` renders the children without a bubble, and a string child renders through `ChatMessageText`.',
      name: 'ChatMessage',
    },
    {
      description:
        'Message text with `mentions` (known handles without `@`) set in bold. Pass it as the child of `ChatMessage` when the message has mentions.',
      name: 'ChatMessageText',
    },
    {
      description:
        'Long text cut at `maxPreviewLength` (500) with a show more trigger. Requires `text`, `side`, `showMoreLabel` and `showLessLabel`; `renderText` keeps the mention formatting.',
      name: 'ChatCollapsibleMessage',
    },
    {
      description:
        'Quoted message above a reply. `onClick` hands the navigation to the consumer, which scrolls to the source and sets `highlighted` on it.',
      name: 'ChatReplyReference',
    },
    {
      description:
        'Reply, reaction and menu controls that show on hover or focus. `reactionPicker` receives the toolbar ref for `popupAnchor`; the reply and menu groups each need their label and tooltip.',
      name: 'ChatMessageActionToolbar',
    },
    {
      description:
        '`ChatReactionPicker` chooses an emoji from `options`; `ChatReactionChip` is one controlled reaction (`selected`, `count`, `onClick`) with an optional reactor list in `reactorContent`.',
      name: 'ChatReactionPicker, ChatReactionChip',
    },
    {
      description:
        'Focused reply over the timeline, in the conversation `overlay` inside `AnimatePresence`. Takes the measured `target`, `dismissalRef` (`cancel` or `send`) and `onCancel`.',
      name: 'ChatReplyPreview',
    },
    {
      description:
        '`ChatDatePill`, `ChatUnreadDivider`, `ChatTypingIndicator` and `ChatDeliveryIndicator` mark the timeline: sticky dates, the unread boundary, who is typing and the `status` of a sent message.',
      name: 'Timeline',
    },
    {
      description:
        '`ChatEmptyState`, `ChatLoadingState` and `ChatStatusBar` replace or annotate the timeline while joining, loading, disconnected or without access.',
      name: 'States',
    },
    {
      description:
        '`ChatMemberList` and `ChatMemberSection` render member rows with supplied actions; `ChatMessageInfo` groups the recipients of one message.',
      name: 'People',
    },
  ],
  description: {
    component:
      'COSS Chat, unmodified. Composable chat parts imported from their own files under `chat/conversation/`, with no global provider: the consumer owns the messages, the draft and every action. The input is the COSS `Composer`.',
  },
  usage,
} satisfies UsageDocsParameters & Record<string, unknown>

const meta = preview.meta({
  component: ChatConversation,
  decorators: [ConversationFrame],
  parameters: { controls: { disable: true }, docs },
  subcomponents: {
    ChatCollapsibleMessage,
    ChatDatePill,
    ChatDeliveryIndicator,
    ChatEmptyState,
    ChatLoadingState,
    ChatMemberSection,
    ChatMessage,
    ChatMessageActionToolbar,
    ChatMessageInfo,
    ChatMessageText,
    ChatReactionChip,
    ChatReactionPicker,
    ChatReplyPreview,
    ChatReplyReference,
    ChatStatusBar,
    ChatTypingIndicator,
    ChatUnreadDivider,
  },
  tags: ['autodocs'],
  title: 'Patterns/Chat/Conversation',
})

function MessageActions({ side }: Readonly<{ side: 'incoming' | 'outgoing' }>) {
  return (
    <ChatMessageActionToolbar
      menuChildren={<MenuItem>Copy text</MenuItem>}
      moreLabel="More actions"
      moreTooltip="More"
      onReply={() => undefined}
      reactionPicker={(toolbarRef) => (
        <ChatReactionPicker
          inToolbar
          onSelect={() => undefined}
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
}

export const Default = meta.story({
  render: function Render() {
    const scroll = useChatScroll({ itemCount: 3 })
    return (
      <ChatConversation
        jumpLabel="Jump to latest"
        label="Product launch"
        scroll={scroll}
      >
        <div className="space-y-1">
          <ChatDatePill>Yesterday</ChatDatePill>
          <ChatMessage
            actions={<MessageActions side="incoming" />}
            author="Casey"
            avatar={
              <Avatar aria-hidden="true">
                <AvatarFallback>C</AvatarFallback>
              </Avatar>
            }
            side="incoming"
          >
            Can you review the onboarding copy before Friday?
          </ChatMessage>
          <ChatMessage
            actions={<MessageActions side="incoming" />}
            author="Casey"
            avatar={
              <Avatar aria-hidden="true">
                <AvatarFallback>C</AvatarFallback>
              </Avatar>
            }
            grouped
            reactions={
              <ChatReactionChip
                count={2}
                emoji="🎉"
                label="Party, 2"
                onClick={() => undefined}
                reactorContent={<p className="m-0 p-1 text-sm">Jordan, Sam</p>}
                reactorLabel="Reacted with Party"
                selected={false}
              />
            }
            side="incoming"
          >
            <ChatMessageText
              mentions={['Jordan']}
              text="@Jordan can take the pricing section."
            />
          </ChatMessage>
          <ChatUnreadDivider>1 unread message</ChatUnreadDivider>
          <ChatMessage
            actions={<MessageActions side="outgoing" />}
            className="pt-3"
            footer={
              <>
                <span>09:42</span>
                <ChatDeliveryIndicator label="Read" status="read" />
              </>
            }
            side="outgoing"
          >
            Sure, I will send notes tomorrow morning.
          </ChatMessage>
          <ChatTypingIndicator label="Casey is typing…" visible={false} />
        </div>
      </ChatConversation>
    )
  },
})
