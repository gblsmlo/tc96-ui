import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ChatConversation1 as ChatConversation1Block,
  type ChatConversation1Props,
} from '@tc96/blocks/ai-agents/chat-conversation/chat-conversation-1'
import {
  ChatConversation2 as ChatConversation2Block,
  type ChatConversation2Props,
} from '@tc96/blocks/ai-agents/chat-conversation/chat-conversation-2'
import { ChatInit4 } from '@tc96/blocks/ai-agents/chat-init/chat-init-4'
import { type ReactElement, useState } from 'react'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { platformActions } from '../chat-init/fixtures/chat-actions.tsx'
import { startConnectors } from '../chat-init/fixtures/chat-init-2.tsx'
import { chatInit4PtBr } from '../chat-init/fixtures/chat-init-4-texts.ts'
import {
  copilotAttachActions,
  copilotModels,
} from '../fixtures/chat-composer.tsx'
import {
  copilotAgents,
  copilotChips,
  copilotMessages,
  copilotReply,
  copilotStarters,
} from './fixtures/chat-conversation-1.tsx'
import { chatConversation1PtBr } from './fixtures/chat-conversation-1-texts.ts'
import {
  copilotChatActions,
  copilotChats,
  copilotFolders,
  copilotLinks,
  copilotStatuses,
  copilotThreads,
  copilotToday,
  otherThread,
} from './fixtures/chat-conversation-2.tsx'
import { chatConversation2PtBr } from './fixtures/chat-conversation-2-texts.ts'
import { PlatformShell } from './fixtures/platform-shell.tsx'

const meta = {
  args: {
    agents: copilotAgents,
    attachActions: copilotAttachActions,
    chips: copilotChips,
    messages: copilotMessages,
    model: 'atlas-pro',
    models: copilotModels,
    onAttach: fn(),
    onChipRemove: fn(),
    onCopy: fn(),
    onFeedback: fn(),
    onModelChange: fn(),
    onRegenerate: fn(),
    onSend: fn(),
    onWebSearchChange: fn(),
    starters: copilotStarters,
  },
  component: ChatConversation1Block,
  parameters: { layout: 'fullscreen' },
  subcomponents: {
    ChatConversation2: metaComponent<ChatConversation2Props>(
      ChatConversation2Block,
    ),
  },
  tags: ['!autodocs'],
  title: 'Blocks/AI & Agents/Chat Conversation',
} satisfies Meta<typeof ChatConversation1Block>

export default meta

export const ChatConversation1: StoryObj<ChatConversation1Props> = {
  args: chatConversation1PtBr,
  decorators: [
    (Story) => (
      <div className="flex h-svh flex-col">
        <Story />
      </div>
    ),
  ],
  name: 'ChatConversation1',
}

export const ChatConversation2: StoryObj<ChatConversation2Props> = {
  args: {
    ...chatConversation2PtBr,
    activeChatId: 'churn',
    chatActions: copilotChatActions,
    chats: copilotChats,
    folders: copilotFolders,
    groupBy: 'date',
    links: copilotLinks,
    onChatAction: fn(),
    onChatsRetry: fn(),
    onGroupByChange: fn(),
    onNewChat: fn(),
    onPinChange: fn(),
    statuses: copilotStatuses,
    timeZone: 'America/Sao_Paulo',
    today: copilotToday,
  },
  name: 'ChatConversation2',
  render: (args) => <CopilotPage {...args} />,
}

/** What the app holds for the page: the conversations, the open one and its messages. */
function CopilotPage({
  activeChatId: firstChatId,
  chats: firstChats,
  groupBy: firstGroupBy,
  messages: _messages,
  ...props
}: ChatConversation2Props) {
  const [chats, setChats] = useState(firstChats)
  const [activeChatId, setActiveChatId] = useState(firstChatId)
  const [connectors, setConnectors] = useState(startConnectors)
  const [groupBy, setGroupBy] = useState(firstGroupBy)
  const [threads, setThreads] = useState(copilotThreads)
  const active = chats.find((item) => item.id === activeChatId)
  const messages = active
    ? (threads[active.id] ?? otherThread(active.title))
    : []

  const applyChatAction = (actionId: string, chatId: string) => {
    props.onChatAction?.(actionId, chatId)
    if (actionId !== 'delete') return
    setChats(chats.filter((item) => item.id !== chatId))
    if (chatId === activeChatId) setActiveChatId(undefined)
  }

  const send = (text: string) => {
    props.onSend(text)
    const id = active?.id ?? `chat-${chats.length + 1}`
    if (!active) {
      setChats([
        {
          href: `#${id}`,
          id,
          title: text,
          updatedAt: copilotToday.toISOString(),
        },
        ...chats,
      ])
      setActiveChatId(id)
    }
    setThreads({
      ...threads,
      [id]: [
        ...messages,
        { id: `${id}-${messages.length}`, role: 'user', text },
        {
          agentId: 'data',
          id: `${id}-${messages.length + 1}`,
          role: 'assistant',
          text: copilotReply(text),
        },
      ],
    })
  }

  const renderChatLink = (href: string): ReactElement => (
    // oxlint-disable-next-line jsx-a11y/anchor-has-content -- the row puts the title of the conversation inside it
    <a
      href={href}
      onClick={(event) => {
        event.preventDefault()
        const id = href.slice(1)
        if (chats.some((item) => item.id === id)) setActiveChatId(id)
      }}
    />
  )

  return (
    <PlatformShell page={active?.title ?? 'Nova conversa'}>
      <ChatConversation2Block
        {...props}
        activeChatId={activeChatId}
        chats={chats}
        groupBy={groupBy}
        messages={messages}
        newChat={
          <ChatInit4
            {...chatInit4PtBr}
            actions={platformActions}
            attachActions={props.attachActions}
            connectors={connectors}
            conversationActions={copilotChatActions}
            conversations={chats.map((item) => ({
              createdAt: item.updatedAt,
              href: item.href,
              id: item.id,
              title: item.title,
            }))}
            locale="pt-BR"
            model={props.model}
            models={props.models}
            onAttach={props.onAttach}
            onConnectorChange={(id, enabled) =>
              setConnectors(
                connectors.map((item) =>
                  item.id === id ? { ...item, enabled } : item,
                ),
              )
            }
            onConversationAction={applyChatAction}
            onModelChange={props.onModelChange}
            onSend={send}
            renderLink={renderChatLink}
            timeZone={props.timeZone}
          />
        }
        onChatAction={applyChatAction}
        onGroupByChange={(next) => {
          props.onGroupByChange?.(next)
          setGroupBy(next)
        }}
        onNewChat={() => {
          props.onNewChat()
          setActiveChatId(undefined)
        }}
        onPinChange={(chatId, pinned) => {
          props.onPinChange?.(chatId, pinned)
          setChats(
            chats.map((item) =>
              item.id === chatId ? { ...item, pinned } : item,
            ),
          )
        }}
        onSend={send}
        renderLink={renderChatLink}
      />
    </PlatformShell>
  )
}
