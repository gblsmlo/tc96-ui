import { useState } from 'react'
import { View } from 'react-native'
import { Button } from '../../components/button'
import { attachButton, Draft } from '../composer/composer-fixtures'
import { StateSurface } from '../state-surface'
import { ChatConversation } from './chat-conversation'
import {
  ChatDatePill,
  ChatStatusBar,
  ChatTypingIndicator,
  ChatUnreadDivider,
} from './chat-marks'
import { ChatMessage } from './chat-message'

export interface Message {
  day: string
  footer?: string
  id: string
  own?: boolean
  text: string
}

const texts = [
  'Did you listen to the new take?',
  'The chorus sounds much better now.',
  'I did! The second voice is great.',
  'Only the bridge comes in a little late.',
  'Let me fix it and send another one.',
]

export const messages: Message[] = Array.from({ length: 30 }, (_, index) => ({
  day: index < 15 ? 'Yesterday' : 'Today',
  footer: index % 5 === 3 ? 'Read 9:41' : undefined,
  id: String(index + 1),
  own: index % 5 === 2 || index % 5 === 3,
  text: texts[index % 5]!,
}))

export interface ConversationProps {
  messages?: readonly Message[]
  offline?: boolean
  onMessageLongPress?: (id: string) => void
  typing?: boolean
}

const firstUnread = '28'

/** Keeps the messages and adds the ones the person sends, as the caller does. */
export const Conversation = ({
  messages: initial = messages,
  offline = false,
  onMessageLongPress,
  typing = false,
}: ConversationProps) => {
  const [all, setAll] = useState(initial)
  return (
    <View className="flex-1 bg-background py-safe">
      {offline ? (
        <ChatStatusBar
          action={
            <Button size="sm" variant="outline">
              Try again
            </Button>
          }
          description="Your messages wait until you are back."
          title="You are offline"
        />
      ) : null}
      <ChatConversation
        composer={
          <Draft
            actions={attachButton}
            onSubmit={(text) =>
              setAll((before) => [
                ...before,
                { day: 'Today', id: `new-${before.length}`, own: true, text },
              ])
            }
          />
        }
        empty={
          <StateSurface
            description="Say hello to start."
            kind="empty"
            title="No messages yet"
          />
        }
        footer={typing ? <ChatTypingIndicator label="Ana is typing" /> : null}
        jumpLabel="Go to the latest"
        keyExtractor={({ id }) => id}
        label="Conversation with Ana"
        messages={all}
        renderMessage={({ day, footer, id, own, text }, previous) => {
          const newDay = previous?.day !== day
          const unread = id === firstUnread
          return (
            <>
              {newDay ? <ChatDatePill>{day}</ChatDatePill> : null}
              {unread ? (
                <ChatUnreadDivider>New messages</ChatUnreadDivider>
              ) : null}
              <ChatMessage
                author="Ana Lima"
                footer={footer}
                grouped={
                  !newDay && !unread && Boolean(previous?.own) === Boolean(own)
                }
                onLongPress={
                  onMessageLongPress ? () => onMessageLongPress(id) : undefined
                }
                person={{ label: 'Ana Lima' }}
                side={own ? 'outgoing' : 'incoming'}
              >
                {text}
              </ChatMessage>
            </>
          )
        }}
      />
    </View>
  )
}
