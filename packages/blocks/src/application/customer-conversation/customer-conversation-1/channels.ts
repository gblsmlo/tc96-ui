import type { ChatsPanelItemProps } from '@tc96/patterns/chat/chats-panel/core'
import instagram from '@thesvg/icons/instagram'
import messenger from '@thesvg/icons/messenger'
import whatsapp from '@thesvg/icons/whatsapp'

export interface CustomerConversation1Channel {
  /** Names the channel for a screen reader. */
  label: string
  /** Brand mark of the provider, an `@thesvg/icons` module; without it only the name of the inbox tells the channel. */
  mark?: ChatsPanelItemProps['channel']
}

export const customerConversation1Channels: Readonly<
  Record<string, CustomerConversation1Channel>
> = {
  email: { label: 'Email' },
  instagram: { label: 'Instagram', mark: instagram },
  messenger: { label: 'Messenger', mark: messenger },
  website: { label: 'Website' },
  whatsapp: { label: 'WhatsApp', mark: whatsapp },
}
