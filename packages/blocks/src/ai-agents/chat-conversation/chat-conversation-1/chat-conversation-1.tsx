'use client'

import { cn } from '@tc96/utils'
import { type ReactElement, useId } from 'react'
import { ChatThread } from '../shared/chat-thread'
import { defaultChatThreadLabels } from '../shared/labels'
import type { ChatConversation1Props } from './types'

/** Copilot conversation: a transcript of questions and answers, and a docked composer with context chips, attach, web search, extended thinking, model and send. With no messages the transcript gives way to a starter view of prompt shortcuts. Controlled: it never calls a model, streams, fetches or persists; the app passes the messages, grows the last answer while it streams and sets `responding`. */
export function ChatConversation1({
  className,
  labels: labelsOverride,
  ...thread
}: Readonly<ChatConversation1Props>): ReactElement {
  const labels = { ...defaultChatThreadLabels, ...labelsOverride }
  const titleId = `chat-conversation-1-title-${useId()}`

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        'flex min-h-160 flex-1 flex-col bg-background pb-4',
        className,
      )}
      data-slot="chat-conversation-1"
    >
      <h2 className="sr-only" id={titleId}>
        {labels.title}
      </h2>
      <ChatThread {...thread} labels={labels} />
    </section>
  )
}
