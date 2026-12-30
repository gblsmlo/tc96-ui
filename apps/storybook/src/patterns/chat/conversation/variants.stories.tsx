import { ChatConversation } from '@tc96/patterns/chat/conversation/chat-conversation'
import { ChatDatePill } from '@tc96/patterns/chat/conversation/chat-date-pill'
import { ChatDeliveryIndicator } from '@tc96/patterns/chat/conversation/chat-delivery-indicator'
import { ChatMessage } from '@tc96/patterns/chat/conversation/chat-message'
import { ChatMessageActionToolbar } from '@tc96/patterns/chat/conversation/chat-message-actions'
import { ChatMessageText } from '@tc96/patterns/chat/conversation/chat-message-text'
import { ChatReactionChip } from '@tc96/patterns/chat/conversation/chat-reaction-chip'
import { ChatReactionPicker } from '@tc96/patterns/chat/conversation/chat-reaction-picker'
import { ChatTypingIndicator } from '@tc96/patterns/chat/conversation/chat-typing-indicator'
import { ChatUnreadDivider } from '@tc96/patterns/chat/conversation/chat-unread-divider'
import { useChatScroll } from '@tc96/patterns/chat/conversation/hooks/use-chat-scroll'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { MenuItem } from '@tc96/primitives/menu'
import preview from '../../../../.storybook/preview'
import {
  ConversationFrame,
  deliveryControls,
  reactionOptions,
} from './conversation-fixtures'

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

const meta = preview.meta({
  component: ChatDeliveryIndicator,
  decorators: [ConversationFrame],
  parameters: { controls: deliveryControls },
  render: function Render(args) {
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
                <ChatDeliveryIndicator {...args} />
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
  tags: ['!autodocs'],
  title: 'Patterns/Chat/Conversation/Variants',
})

/** For a message still on its way out. */
export const DeliverySending = meta.story({
  args: { label: 'Sending', status: 'sending' },
})

/** For a message that left and reached no one yet. */
export const DeliverySent = meta.story({
  args: { label: 'Sent', status: 'sent' },
})

/** For a message that arrived and was not read. */
export const DeliveryDelivered = meta.story({
  args: { label: 'Delivered', status: 'delivered' },
})

/** For a message that did not go out. */
export const DeliveryFailed = meta.story({
  args: { label: 'Not delivered', status: 'failed' },
})
