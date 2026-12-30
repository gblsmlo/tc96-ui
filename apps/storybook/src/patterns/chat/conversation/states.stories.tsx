import {
  ChatsIcon,
  CloudWarningIcon,
  ShieldSlashIcon,
} from '@phosphor-icons/react'
import { ChatConversation } from '@tc96/patterns/chat/conversation/chat-conversation'
import {
  ChatEmptyState,
  ChatLoadingState,
} from '@tc96/patterns/chat/conversation/chat-states'
import { useChatScroll } from '@tc96/patterns/chat/conversation/hooks/use-chat-scroll'
import { Button } from '@tc96/primitives/button'
import preview from '../../../../.storybook/preview'
import { ConversationFrame } from './conversation-fixtures'

const meta = preview.meta({
  component: ChatConversation,
  decorators: [ConversationFrame],
  parameters: { controls: { disable: true } },
  tags: ['!autodocs'],
  title: 'Patterns/Chat/Conversation/States',
})

/** The history is on its way. */
export const Loading = meta.story({
  render: function Render() {
    const scroll = useChatScroll({ itemCount: 0 })
    return (
      <ChatConversation
        jumpLabel="Jump to latest"
        label="Product launch"
        scroll={scroll}
      >
        <ChatLoadingState label="Loading messages" />
      </ChatConversation>
    )
  },
})

/** The person has not joined yet, and can do it from here. */
export const Empty = meta.story({
  render: function Render() {
    const scroll = useChatScroll({ itemCount: 0 })
    return (
      <ChatConversation
        jumpLabel="Jump to latest"
        label="Product launch"
        scroll={scroll}
      >
        <ChatEmptyState
          description="Join to read the history and send messages."
          icon={<ChatsIcon aria-hidden="true" />}
          title="Product launch"
        >
          <Button>Join conversation</Button>
        </ChatEmptyState>
      </ChatConversation>
    )
  },
})

/** The history did not load, and can be asked for again. */
export const Failed = meta.story({
  render: function Render() {
    const scroll = useChatScroll({ itemCount: 0 })
    return (
      <ChatConversation
        jumpLabel="Jump to latest"
        label="Product launch"
        scroll={scroll}
      >
        <ChatEmptyState
          description="The messages could not be loaded."
          icon={<CloudWarningIcon aria-hidden="true" />}
          title="History unavailable"
        >
          <Button variant="outline">Retry</Button>
        </ChatEmptyState>
      </ChatConversation>
    )
  },
})

/** The person lost access; there is nothing to do here. */
export const NoPermission = meta.story({
  render: function Render() {
    const scroll = useChatScroll({ itemCount: 0 })
    return (
      <ChatConversation
        jumpLabel="Jump to latest"
        label="Product launch"
        scroll={scroll}
      >
        <ChatEmptyState
          description="You no longer have access to this conversation."
          icon={<ShieldSlashIcon aria-hidden="true" />}
          title="Access removed"
        />
      </ChatConversation>
    )
  },
})
