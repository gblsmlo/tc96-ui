'use client'

import type { ReactElement } from 'react'
import { ChatStart } from '../shared/chat-start'
import { defaultChatInit2Labels } from './labels'
import type { ChatInit2Props } from './types'

/** First screen of a chat with nothing but the question: a title and the composer, aligned to the start. The plus button of the composer opens the attachments and the connectors. Controlled: the app creates the conversation in `onSend` and navigates to it. */
export function ChatInit2({
  labels,
  ...options
}: Readonly<ChatInit2Props>): ReactElement {
  return (
    <ChatStart
      {...options}
      labels={{ ...defaultChatInit2Labels, ...labels }}
      slot="chat-init-2"
    />
  )
}
