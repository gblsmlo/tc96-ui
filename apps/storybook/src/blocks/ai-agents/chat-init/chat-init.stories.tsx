import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ChatInit1 as ChatInit1Block,
  type ChatInit1Props,
} from '@tc96/blocks/ai-agents/chat-init/chat-init-1'
import {
  ChatInit2 as ChatInit2Block,
  type ChatInit2Props,
} from '@tc96/blocks/ai-agents/chat-init/chat-init-2'
import {
  ChatInit3 as ChatInit3Block,
  type ChatInit3Props,
} from '@tc96/blocks/ai-agents/chat-init/chat-init-3'
import {
  ChatInit4 as ChatInit4Block,
  type ChatInit4Props,
} from '@tc96/blocks/ai-agents/chat-init/chat-init-4'
import {
  ChatInit5 as ChatInit5Block,
  type ChatInit5Props,
} from '@tc96/blocks/ai-agents/chat-init/chat-init-5'
import {
  ChatInit6 as ChatInit6Block,
  type ChatInit6Props,
} from '@tc96/blocks/ai-agents/chat-init/chat-init-6'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import {
  copilotAttachActions,
  copilotAttachChips,
  copilotModels,
} from '../fixtures/chat-composer.tsx'
import { platformActions } from './fixtures/chat-actions.tsx'
import {
  historyActions,
  historyConversations,
} from './fixtures/chat-history.ts'
import { homeSuggestions } from './fixtures/chat-init-1.ts'
import { startConnectors } from './fixtures/chat-init-2.tsx'
import {
  activities,
  activityActions,
  activityNow,
  activityStatuses,
  activityTypes,
} from './fixtures/chat-init-5.tsx'
import {
  deadlineChips,
  deadlinesOfToday,
  legalActions,
  legalActivities,
  legalActivityTypes,
  legalNow,
} from './fixtures/chat-init-6.tsx'
import {
  chatInit1Labels,
  chatInit2Labels,
  chatInit3Labels,
  chatInit4Labels,
  chatInit5Labels,
  chatInit6Labels,
} from '@tc96/locales/pt-BR/blocks/ai-agents/chat-init'

const greeting = 'Oi, Marina. O que vamos resolver hoje?'

const meta = {
  args: {
    attachActions: copilotAttachActions,
    model: 'atlas-pro',
    models: copilotModels,
    onAttach: fn(),
    onChipRemove: fn(),
    onModelChange: fn(),
    onSend: fn(),
  },
  component: ChatInit1Block,
  decorators: [
    (Story) => (
      <div className="flex h-svh flex-col">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'fullscreen' },
  subcomponents: {
    ChatInit2: metaComponent<ChatInit2Props>(ChatInit2Block),
    ChatInit3: metaComponent<ChatInit3Props>(ChatInit3Block),
    ChatInit4: metaComponent<ChatInit4Props>(ChatInit4Block),
    ChatInit5: metaComponent<ChatInit5Props>(ChatInit5Block),
    ChatInit6: metaComponent<ChatInit6Props>(ChatInit6Block),
  },
  tags: ['!autodocs'],
  title: 'Blocks/AI & Agents/Chat Init',
} satisfies Meta<typeof ChatInit1Block>

export default meta

export const ChatInit1: StoryObj<ChatInit1Props> = {
  args: {
    labels: { ...chatInit1Labels, greeting: 'Por onde começamos, Marina?' },
    conversationActions: historyActions,
    conversations: historyConversations,
    locale: 'pt-BR',
    onConversationAction: fn(),
    timeZone: 'America/Sao_Paulo',
    onRetry: fn(),
    suggestions: homeSuggestions,
  },
  name: 'ChatInit1',
  render: (args) => <HomeScreen {...args} />,
}

export const ChatInit2: StoryObj<ChatInit2Props> = {
  args: {
    labels: { ...chatInit2Labels, title: greeting },
    connectors: startConnectors,
    onConnectorChange: fn(),
  },
  name: 'ChatInit2',
  render: (args) => <StartScreen {...args} />,
}

export const ChatInit3: StoryObj<ChatInit3Props> = {
  args: {
    labels: { ...chatInit3Labels, title: greeting },
    actions: platformActions,
    connectors: startConnectors,
    onConnectorChange: fn(),
  },
  name: 'ChatInit3',
  render: (args) => <ActionScreen {...args} />,
}

export const ChatInit4: StoryObj<ChatInit4Props> = {
  args: {
    labels: { ...chatInit4Labels, title: greeting },
    actions: platformActions,
    connectors: startConnectors,
    conversationActions: historyActions,
    conversations: historyConversations,
    locale: 'pt-BR',
    onConnectorChange: fn(),
    onConversationAction: fn(),
    onRetry: fn(),
    timeZone: 'America/Sao_Paulo',
  },
  name: 'ChatInit4',
  render: (args) => <HistoryScreen {...args} />,
}

export const ChatInit5: StoryObj<ChatInit5Props> = {
  args: {
    labels: { ...chatInit5Labels, title: greeting },
    actions: platformActions,
    activities,
    activityActions,
    activityStatuses,
    activityTypes,
    connectors: startConnectors,
    locale: 'pt-BR',
    now: activityNow,
    onActivityAction: fn(),
    onConnectorChange: fn(),
    onRetry: fn(),
    onUnreadChange: fn(),
  },
  name: 'ChatInit5',
  render: (args) => <ActivityScreen {...args} />,
}

export const ChatInit6: StoryObj<ChatInit6Props> = {
  args: {
    labels: {
      ...chatInit6Labels,
      title: 'Oi, Beatriz. O que vamos resolver hoje?',
    },
    actions: legalActions,
    activities: legalActivities,
    activityActions,
    activityStatuses,
    activityTypes: legalActivityTypes,
    connectors: startConnectors,
    deadlines: deadlinesOfToday,
    locale: 'pt-BR',
    now: legalNow,
    onActivityAction: fn(),
    onConnectorChange: fn(),
    onDeadlinesAdd: fn(),
    onDeadlinesRetry: fn(),
    onRetry: fn(),
    onUnreadChange: fn(),
    timeZone: 'America/Sao_Paulo',
  },
  name: 'ChatInit6',
  render: (args) => <DeadlineScreen {...args} />,
}

/** What the app holds for the history of a first screen. */
function useHistoryOptions({
  conversations: firstConversations,
  onConversationAction,
}: Pick<ChatInit4Props, 'conversations' | 'onConversationAction'>) {
  const [conversations, setConversations] = useState(firstConversations)
  return {
    conversations,
    onConversationAction: (id: string, conversationId: string) => {
      onConversationAction?.(id, conversationId)
      if (id === 'delete')
        setConversations(
          conversations.filter((item) => item.id !== conversationId),
        )
    },
  }
}

function HomeScreen({
  model: firstModel,
  onModelChange,
  ...props
}: ChatInit1Props) {
  const [model, setModel] = useState(firstModel)
  return (
    <ChatInit1Block
      {...props}
      {...useHistoryOptions(props)}
      model={model}
      onModelChange={(next) => {
        onModelChange?.(next)
        setModel(next)
      }}
    />
  )
}

/** What the app holds for the composer of a start screen. */
function useComposerOptions({
  chips: firstChips = [],
  connectors: firstConnectors = [],
  model: firstModel,
  onAttach,
  onChipRemove,
  onConnectorChange,
  onModelChange,
}: Pick<
  ChatInit2Props,
  | 'chips'
  | 'connectors'
  | 'model'
  | 'onAttach'
  | 'onChipRemove'
  | 'onConnectorChange'
  | 'onModelChange'
>) {
  const [chips, setChips] = useState(firstChips)
  const [connectors, setConnectors] = useState(firstConnectors)
  const [model, setModel] = useState(firstModel)
  return {
    chips,
    connectors,
    model,
    onAttach: (id: string) => {
      onAttach?.(id)
      const chip = copilotAttachChips[id]
      if (chip && !chips.includes(chip)) setChips([...chips, chip])
    },
    onChipRemove: (id: string) => {
      onChipRemove?.(id)
      setChips(chips.filter((chip) => chip.id !== id))
    },
    onConnectorChange: (id: string, enabled: boolean) => {
      onConnectorChange?.(id, enabled)
      setConnectors(
        connectors.map((item) =>
          item.id === id ? { ...item, enabled } : item,
        ),
      )
    },
    onModelChange: (next: string) => {
      onModelChange?.(next)
      setModel(next)
    },
  }
}

function StartScreen(props: ChatInit2Props) {
  return <ChatInit2Block {...props} {...useComposerOptions(props)} />
}

function ActionScreen(props: ChatInit3Props) {
  return <ChatInit3Block {...props} {...useComposerOptions(props)} />
}

function HistoryScreen(props: ChatInit4Props) {
  return (
    <ChatInit4Block
      {...props}
      {...useComposerOptions(props)}
      {...useHistoryOptions(props)}
    />
  )
}

function useActivities<T extends { id: string }>({
  activities: firstActivities,
  onActivityAction,
  onUnreadChange,
}: Readonly<{
  activities: readonly T[]
  onActivityAction?: ChatInit5Props['onActivityAction']
  onUnreadChange?: ChatInit5Props['onUnreadChange']
}>) {
  const [activities, setActivities] = useState(firstActivities)
  return {
    activities,
    onActivityAction: (actionId: string, activityId: string) => {
      onActivityAction?.(actionId, activityId)
      if (actionId === 'archive')
        setActivities(activities.filter((item) => item.id !== activityId))
    },
    onUnreadChange: (activityId: string, unread: boolean) => {
      onUnreadChange?.(activityId, unread)
      setActivities(
        activities.map((item) =>
          item.id === activityId ? { ...item, unread } : item,
        ),
      )
    },
  }
}

function ActivityScreen(props: ChatInit5Props) {
  return (
    <ChatInit5Block
      {...props}
      {...useComposerOptions(props)}
      {...useActivities(props)}
    />
  )
}

function DeadlineScreen({ onDeadlinesAdd, ...props }: ChatInit6Props) {
  const composer = useComposerOptions(props)
  const [addedIds, setAddedIds] = useState<string[]>([])
  return (
    <ChatInit6Block
      {...props}
      {...composer}
      {...useActivities(props)}
      chips={[
        ...deadlineChips.filter(({ id }) => addedIds.includes(id)),
        ...composer.chips,
      ]}
      onChipRemove={(id) => {
        composer.onChipRemove(id)
        setAddedIds(addedIds.filter((added) => added !== id))
      }}
      onDeadlinesAdd={(ids) => {
        onDeadlinesAdd?.(ids)
        setAddedIds(ids)
      }}
    />
  )
}
