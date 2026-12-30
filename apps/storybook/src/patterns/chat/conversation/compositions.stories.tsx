import { CheckIcon, ChecksIcon } from '@phosphor-icons/react'
import { ChatCollapsibleMessage } from '@tc96/patterns/chat/conversation/chat-collapsible-message'
import { ChatConversation } from '@tc96/patterns/chat/conversation/chat-conversation'
import { ChatMemberSection } from '@tc96/patterns/chat/conversation/chat-members'
import { ChatMessage } from '@tc96/patterns/chat/conversation/chat-message'
import { ChatMessageBubble } from '@tc96/patterns/chat/conversation/chat-message-bubble'
import { ChatMessageInfo } from '@tc96/patterns/chat/conversation/chat-message-info'
import { ChatMessageText } from '@tc96/patterns/chat/conversation/chat-message-text'
import { ChatReplyReference } from '@tc96/patterns/chat/conversation/chat-reply-reference'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import preview from '../../../../.storybook/preview'
import { longText, MessageFrame } from './conversation-fixtures'

const meta = preview.meta({
  component: ChatConversation,
  decorators: [MessageFrame],
  parameters: { controls: { disable: true } },
  tags: ['!autodocs'],
  title: 'Patterns/Chat/Conversation/Compositions',
})

/** For a message that answers another; the quote leads back to it. */
export const MessageWithReply = meta.story({
  render: () => (
    <ChatMessage
      author="Casey"
      avatar={
        <Avatar aria-hidden="true">
          <AvatarFallback>C</AvatarFallback>
        </Avatar>
      }
      side="incoming"
    >
      <ChatReplyReference
        author="Jordan"
        preview="Can you review the onboarding copy before Friday?"
      />
      <ChatMessageText text="Notes are in the doc." />
    </ChatMessage>
  ),
})

/** For a text too long to read in the flow, cut until the person asks for the rest. */
export const MessageWithLongText = meta.story({
  render: () => (
    <ChatMessage
      author="Casey"
      avatar={
        <Avatar aria-hidden="true">
          <AvatarFallback>C</AvatarFallback>
        </Avatar>
      }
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
  ),
})

/** For content with no bubble, such as the mark of a deleted message. */
export const MessageWithoutBubble = meta.story({
  render: () => (
    <ChatMessage
      author="Casey"
      avatar={
        <Avatar aria-hidden="true">
          <AvatarFallback>C</AvatarFallback>
        </Avatar>
      }
      bubble={false}
      side="incoming"
    >
      <p className="m-0 text-muted-foreground text-sm italic">
        This message was deleted.
      </p>
    </ChatMessage>
  ),
})

/** For who received and who read one sent message. */
export const MessageInfo = meta.story({
  render: () => (
    <ChatMessageInfo
      groups={[
        {
          icon: <ChecksIcon aria-hidden="true" className="size-3.5" />,
          id: 'read',
          label: 'Read by',
          members: [
            {
              avatar: (
                <Avatar aria-hidden="true">
                  <AvatarFallback>C</AvatarFallback>
                </Avatar>
              ),
              id: 'casey',
              name: 'Casey',
            },
          ],
        },
        {
          icon: <CheckIcon aria-hidden="true" className="size-3.5" />,
          id: 'delivered',
          label: 'Delivered to',
          members: [
            {
              avatar: (
                <Avatar aria-hidden="true">
                  <AvatarFallback>J</AvatarFallback>
                </Avatar>
              ),
              id: 'jordan',
              name: 'Jordan',
            },
            {
              avatar: (
                <Avatar aria-hidden="true">
                  <AvatarFallback>S</AvatarFallback>
                </Avatar>
              ),
              id: 'sam',
              name: 'Sam',
            },
          ],
        },
      ]}
      message={
        <ChatMessageBubble side="outgoing">
          <ChatMessageText text="The new onboarding flow ships on Friday." />
        </ChatMessageBubble>
      }
      metadata="Today, 09:42"
    />
  ),
})

/** For the people of the conversation, each with what can be done about them. */
export const MemberList = meta.story({
  render: () => (
    <ChatMemberSection
      heading="Members · 3"
      label="Members"
      members={[
        {
          action: (
            <Button aria-label="Remove Casey" size="sm" variant="ghost">
              Remove
            </Button>
          ),
          avatar: (
            <Avatar aria-hidden="true">
              <AvatarFallback>C</AvatarFallback>
            </Avatar>
          ),
          badges: <Badge variant="outline">Owner</Badge>,
          id: 'casey',
          name: 'Casey',
        },
        {
          action: (
            <Button aria-label="Remove Jordan" size="sm" variant="ghost">
              Remove
            </Button>
          ),
          avatar: (
            <Avatar aria-hidden="true">
              <AvatarFallback>J</AvatarFallback>
            </Avatar>
          ),
          id: 'jordan',
          name: 'Jordan',
        },
        {
          action: (
            <Button aria-label="Remove Sam" size="sm" variant="ghost">
              Remove
            </Button>
          ),
          avatar: (
            <Avatar aria-hidden="true">
              <AvatarFallback>S</AvatarFallback>
            </Avatar>
          ),
          dimmed: true,
          id: 'sam',
          name: 'Sam',
        },
      ]}
    />
  ),
})
