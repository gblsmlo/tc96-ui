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
import type { UsageDocsParameters } from '../../../../.storybook/docs-page.tsx'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  ComposedConversation,
  conversationArgs,
  conversationArgTypes,
  ConversationFrame,
  type ConversationStoryArgs,
} from './conversation-fixtures'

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

const meta = preview.type<{ args: ConversationStoryArgs }>().meta({
  args: conversationArgs,
  argTypes: conversationArgTypes,
  component: metaComponent<ConversationStoryArgs>(ChatConversation),
  decorators: [ConversationFrame],
  parameters: { docs },
  render: (args) => <ComposedConversation {...args} />,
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

export const Default = meta.story()
