import {
  ChatConversation,
  type ChatConversationProps,
} from '@tc96/patterns/chat/conversation/chat-conversation'
import { useChatScroll } from '@tc96/patterns/chat/conversation/hooks/use-chat-scroll'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'

export const PersonAvatar = ({ name }: Readonly<{ name: string }>) => (
  <Avatar aria-hidden="true">
    <AvatarFallback>{name.charAt(0)}</AvatarFallback>
  </Avatar>
)

export const Conversation = ({
  itemCount,
  ...props
}: Readonly<
  Omit<ChatConversationProps, 'jumpLabel' | 'label' | 'scroll'> & {
    itemCount: number
  }
>) => (
  <ChatConversation
    {...props}
    jumpLabel="Jump to latest"
    label="Product launch"
    scroll={useChatScroll({ itemCount })}
  />
)
