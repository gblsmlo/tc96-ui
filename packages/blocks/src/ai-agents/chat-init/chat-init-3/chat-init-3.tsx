'use client'

import type { ReactElement } from 'react'
import { ChatStart } from '../shared/chat-start'
import { defaultChatInit3Labels } from './labels'
import type { ChatInit3Props } from './types'

/** First screen of a chat that also starts the work of the platform: a title and the composer, with the actions people repeat, such as noting an expense, one press away under it. Picking an action writes its prompt in the composer and never sends it. Controlled: the app creates the conversation in `onSend`. */
export function ChatInit3({
  actions,
  labels: labelsOverride,
  ...options
}: Readonly<ChatInit3Props>): ReactElement {
  const labels = { ...defaultChatInit3Labels, ...labelsOverride }

  return (
    <ChatStart
      {...options}
      actions={actions}
      actionsLabel={labels.actions}
      labels={labels}
      slot="chat-init-3"
    />
  )
}
