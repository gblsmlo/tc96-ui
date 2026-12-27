import {
  ChatsIcon,
  ChatTextIcon,
  CloudWarningIcon,
} from '@phosphor-icons/react'
import { ChatConversation } from '@tc96/patterns/chat/conversation/chat-conversation'
import { ChatDatePill } from '@tc96/patterns/chat/conversation/chat-date-pill'
import {
  ChatEmptyState,
  ChatLoadingState,
} from '@tc96/patterns/chat/conversation/chat-states'
import { useChatScroll } from '@tc96/patterns/chat/conversation/hooks/use-chat-scroll'
import { Button } from '@tc96/primitives/button'
import { Container } from '@tc96/primitives/container'
import { Stack } from '@tc96/primitives/stack'
import type { ReactElement } from 'react'
import { ConversationComposer } from './conversation-composer'
import { ConversationMessage } from './conversation-message'
import { type ConversationDates, messageDay } from './dates'
import type {
  ConversationContact,
  ConversationLabels,
  ConversationEntry,
  ConversationMode,
} from './types'

export interface ConversationThreadProps {
  contact?: ConversationContact
  dates: ConversationDates
  error: boolean
  labels: ConversationLabels
  messages: readonly ConversationEntry[]
  onRetry?: () => void
  onSend: (text: string, mode: ConversationMode) => void
  pending: boolean
}

interface Day {
  label: string
  messages: ConversationEntry[]
}

function daysOf(
  messages: readonly ConversationEntry[],
  dates: ConversationDates,
): Day[] {
  const days: Day[] = []
  for (const message of messages) {
    const label = messageDay(message.at, dates)
    const last = days.at(-1)
    if (last?.label === label) last.messages.push(message)
    else days.push({ label, messages: [message] })
  }
  return days
}

const authorOf = (message: ConversationEntry) =>
  'author' in message ? message.author : undefined

const continues = (
  message: ConversationEntry,
  previous: ConversationEntry | undefined,
) => message.kind === previous?.kind && authorOf(message) === authorOf(previous)

/** The timeline of the open conversation with the composer docked under it. */
export function ConversationThread({
  contact,
  dates,
  error,
  labels,
  messages,
  onRetry,
  onSend,
  pending,
}: Readonly<ConversationThreadProps>): ReactElement {
  const scroll = useChatScroll({ itemCount: messages.length })
  const showMessages = !pending && !error && messages.length > 0

  return (
    <>
      <ChatConversation
        contentClassName={
          showMessages || pending
            ? undefined
            : 'flex min-h-full flex-col justify-center'
        }
        jumpLabel={labels.jump}
        label={labels.thread(contact?.name ?? '')}
        scroll={scroll}
      >
        {pending ? (
          <Container padded={false} size="md">
            <ChatLoadingState label={labels.threadLoading} />
          </Container>
        ) : error ? (
          <ChatEmptyState
            description={labels.errorDescription}
            icon={<CloudWarningIcon aria-hidden="true" />}
            title={labels.threadErrorTitle}
          >
            {onRetry ? (
              <Button onClick={onRetry} variant="outline">
                {labels.retry}
              </Button>
            ) : null}
          </ChatEmptyState>
        ) : contact && showMessages ? (
          <Container
            padded={false}
            render={<Stack className="pt-4" gap="6" />}
            size="md"
          >
            {daysOf(messages, dates).map((day) => (
              <Stack gap="4" key={day.label}>
                <ChatDatePill>{day.label}</ChatDatePill>
                {day.messages.map((message, index) => (
                  <ConversationMessage
                    contact={contact}
                    dates={dates}
                    grouped={continues(message, day.messages[index - 1])}
                    key={message.id}
                    labels={labels}
                    message={message}
                  />
                ))}
              </Stack>
            ))}
          </Container>
        ) : (
          <ChatEmptyState
            description={labels.noMessagesDescription}
            icon={<ChatTextIcon aria-hidden="true" />}
            title={labels.noMessagesTitle}
          />
        )}
      </ChatConversation>
      {error ? null : (
        <div className="shrink-0 px-4 pt-2">
          <Container padded={false} size="md">
            <ConversationComposer
              disabled={pending}
              labels={labels}
              onSend={(text, mode) => {
                scroll.atBottomRef.current = true
                onSend(text, mode)
              }}
            />
          </Container>
        </div>
      )}
    </>
  )
}

/** What the space of the thread says while no conversation is open. */
export function ConversationThreadEmpty({
  labels,
}: Readonly<{ labels: ConversationLabels }>): ReactElement {
  return (
    <div className="flex min-h-0 flex-1 flex-col justify-center">
      <ChatEmptyState
        description={labels.selectDescription}
        icon={<ChatsIcon aria-hidden="true" />}
        title={labels.selectTitle}
      />
    </div>
  )
}
