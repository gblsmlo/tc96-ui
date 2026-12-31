'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { ChatHistory } from '../shared/chat-history'
import { ChatStart } from '../shared/chat-start'
import { defaultChatInit4Labels } from './labels'
import type { ChatInit4Props } from './types'

/** First screen of a chat people come back to: a title and the composer, the actions of the platform under it and then the history, one row per conversation with its day and its menu. Picking an action writes its prompt in the composer and never sends it. Controlled: the app creates the conversation in `onSend` and applies the menu in `onConversationAction`. */
export function ChatInit4({
  actions,
  className,
  conversationActions,
  conversations,
  error,
  labels: labelsOverride,
  locale: localeProp,
  onConversationAction,
  onRetry,
  pending,
  renderLink,
  timeZone,
  ...options
}: Readonly<ChatInit4Props>): ReactElement {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultChatInit4Labels, ...labelsOverride }

  return (
    <ChatStart
      {...options}
      actions={actions}
      actionsLabel={labels.actions}
      className={cn('pt-[max(--spacing(10),18svh)]', className)}
      labels={labels}
      slot="chat-init-4"
    >
      <div className="mt-10 empty:hidden">
        <ChatHistory
          conversationActions={conversationActions}
          conversations={conversations}
          error={error}
          labels={labels}
          locale={locale}
          onConversationAction={onConversationAction}
          onRetry={onRetry}
          pending={pending}
          renderLink={renderLink}
          timeZone={timeZone}
          title={labels.history}
        />
      </div>
    </ChatStart>
  )
}
