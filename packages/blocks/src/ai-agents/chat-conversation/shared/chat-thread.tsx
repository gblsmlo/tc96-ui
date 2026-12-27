'use client'

import { CloudWarningIcon } from '@phosphor-icons/react'
import { ChatConversation } from '@tc96/patterns/chat/conversation/chat-conversation'
import {
  ChatEmptyState,
  ChatLoadingState,
} from '@tc96/patterns/chat/conversation/chat-states'
import { ChatTypingIndicator } from '@tc96/patterns/chat/conversation/chat-typing-indicator'
import { useChatScroll } from '@tc96/patterns/chat/conversation/hooks/use-chat-scroll'
import { Button } from '@tc96/primitives/button'
import { Container } from '@tc96/primitives/container'
import { Stack } from '@tc96/primitives/stack'
import type { ReactElement } from 'react'
import { ChatThreadComposer } from './chat-thread-composer'
import { ChatThreadAnswer, ChatThreadUserTurn } from './chat-thread-message'
import { ChatThreadStarterView } from './chat-thread-starter'
import type { ChatThreadLabels, ChatThreadOptions } from './types'

export interface ChatThreadProps extends ChatThreadOptions {
  /** Texts of the thread and of its composer. */
  labels: ChatThreadLabels
}

/** The turns of a conversation and the composer docked under them, in a column that takes the height of its parent. With no messages the turns give way to a starter view of prompt shortcuts. */
export function ChatThread({
  agents = [],
  attachActions = [],
  chips = [],
  error = false,
  extendedThinking,
  labels,
  listening,
  messages,
  model,
  models = [],
  onAttach,
  onChipRemove,
  onCopy,
  onExtendedThinkingChange,
  onFeedback,
  onListeningChange,
  onModelChange,
  onRegenerate,
  onRetry,
  onSend,
  onStop,
  onWebSearchChange,
  pending = false,
  responding = false,
  starters = [],
  webSearch,
}: Readonly<ChatThreadProps>): ReactElement {
  const last = messages.at(-1)
  const streamingId =
    responding && last?.role === 'assistant' ? last.id : undefined
  const waiting = responding && last?.role !== 'assistant'
  const showMessages = !pending && !error && messages.length > 0
  const scroll = useChatScroll({
    itemCount: messages.length,
    layoutKey: `${last?.text.length ?? 0}-${responding}`,
  })
  const modelLabel = (id: string | undefined) =>
    models.find((item) => item.id === id)?.label ?? labels.assistant
  const agentOf = (id: string | undefined) =>
    agents.find((item) => item.id === id)
  const send = (text: string) => {
    scroll.atBottomRef.current = true
    onSend(text)
  }

  return (
    <>
      <ChatConversation
        contentClassName={
          showMessages || pending
            ? undefined
            : 'flex min-h-full flex-col justify-center'
        }
        jumpLabel={labels.jump}
        label={labels.conversation}
        scroll={scroll}
      >
        {pending ? (
          <Container padded={false} size="md">
            <ChatLoadingState label={labels.loading} />
          </Container>
        ) : error ? (
          <ChatEmptyState
            description={labels.errorDescription}
            icon={<CloudWarningIcon aria-hidden="true" />}
            title={labels.errorTitle}
          >
            {onRetry ? (
              <Button onClick={onRetry} variant="outline">
                {labels.retry}
              </Button>
            ) : null}
          </ChatEmptyState>
        ) : showMessages ? (
          <Container
            padded={false}
            render={<Stack className="pt-6" gap="6" />}
            size="md"
          >
            {messages.map((message) =>
              message.role === 'user' ? (
                <ChatThreadUserTurn
                  key={message.id}
                  labels={labels}
                  message={message}
                />
              ) : (
                <ChatThreadAnswer
                  agent={agentOf(message.agentId)}
                  author={
                    agentOf(message.agentId)?.name ?? modelLabel(message.model)
                  }
                  key={message.id}
                  labels={labels}
                  message={message}
                  onCopy={onCopy}
                  onFeedback={onFeedback}
                  onRegenerate={onRegenerate}
                  streaming={message.id === streamingId}
                />
              ),
            )}
            <ChatTypingIndicator label={labels.thinking} visible={waiting} />
          </Container>
        ) : (
          <ChatThreadStarterView
            disabled={responding}
            labels={labels}
            onPrompt={send}
            starters={starters}
          />
        )}
      </ChatConversation>
      {error ? null : (
        <div className="shrink-0 px-4 pt-2">
          <Container padded={false} size="md">
            <ChatThreadComposer
              attachActions={attachActions}
              chips={chips}
              extendedThinking={extendedThinking}
              labels={labels}
              listening={listening}
              model={model}
              models={models}
              onAttach={onAttach}
              onChipRemove={onChipRemove}
              onExtendedThinkingChange={onExtendedThinkingChange}
              onListeningChange={onListeningChange}
              onModelChange={onModelChange}
              onSend={send}
              onStop={onStop}
              onWebSearchChange={onWebSearchChange}
              disabled={pending}
              responding={responding}
              webSearch={webSearch}
            />
          </Container>
        </div>
      )}
    </>
  )
}
