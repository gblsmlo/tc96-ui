import { LockSimpleIcon } from '@phosphor-icons/react'
import { ChatDeliveryIndicator } from '@tc96/patterns/chat/conversation/chat-delivery-indicator'
import { ChatMessage } from '@tc96/patterns/chat/conversation/chat-message'
import { ChatMessageText } from '@tc96/patterns/chat/conversation/chat-message-text'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import type { ReactElement } from 'react'
import { ContactAvatar } from './contact-avatar'
import { type ConversationDates, messageTime } from './dates'
import type {
  CustomerConversation1Contact,
  CustomerConversation1Labels,
  CustomerConversation1Message,
} from './types'

/** One entry of the timeline: a message of the customer, a reply, a private note or an event. */
export function ConversationMessage({
  contact,
  dates,
  grouped,
  labels,
  message,
}: Readonly<{
  contact: CustomerConversation1Contact
  dates: ConversationDates
  /** The entry before it is of the same kind and author. */
  grouped: boolean
  labels: CustomerConversation1Labels
  message: CustomerConversation1Message
}>): ReactElement {
  const time = (
    <time dateTime={message.at}>{messageTime(message.at, dates)}</time>
  )

  if (message.kind === 'event')
    return (
      <Text align="center" foreground="muted" render={<p />} size="xs">
        {message.text} · {time}
      </Text>
    )

  if (message.kind === 'customer')
    return (
      <ChatMessage
        author={contact.name}
        avatar={<ContactAvatar contact={contact} />}
        footer={time}
        grouped={grouped}
        side="incoming"
      >
        {message.text}
      </ChatMessage>
    )

  if (message.kind === 'note')
    return (
      <ChatMessage
        footer={
          <span>
            {message.author} · {time}
          </span>
        }
        grouped={grouped}
        side="outgoing"
      >
        <Stack align="center" direction="row" gap="1">
          <LockSimpleIcon aria-hidden="true" />
          <Text foreground="inherit" size="xs" weight="medium">
            {labels.modes.note}
          </Text>
        </Stack>
        <ChatMessageText text={message.text} />
      </ChatMessage>
    )

  return (
    <ChatMessage
      footer={
        <>
          <span>
            {message.author} · {time}
          </span>
          {message.delivery ? (
            <ChatDeliveryIndicator
              label={labels.delivery[message.delivery]}
              status={message.delivery}
            />
          ) : null}
        </>
      }
      grouped={grouped}
      side="outgoing"
    >
      {message.text}
    </ChatMessage>
  )
}
