import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import {
  AssistantComposer,
  type AssistantMessage,
  AssistantPanel,
  type AssistantSuggestion,
  AssistantSuggestions,
} from '@tc96/patterns'
import { useEffect, useRef, useState } from 'react'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { Slot } from '../../../test-utils/anatomy-slot'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  type AssistantControls,
  assistantControlArgs,
  assistantControlArgTypes,
} from './assistant-controls.ts'
import {
  AssistantCanvas,
  ComposerCanvas,
  WorkflowCanvas,
} from './assistant-frame.tsx'
import { ComposedAssistant } from './assistant-layouts.tsx'
import { messages, suggestions } from './fixtures/assistant'
import {
  assistantComposerPtBr,
  assistantPanelPtBr,
  assistantSuggestionsPtBr,
} from '../../../vocabulary/pt-br/patterns/assistant.ts'

interface BehaviorArgs {
  onAttach: () => void
  onEnd: () => void
  onExpandedChange: (expanded: boolean) => void
  onHistory: () => void
  onNewChat: () => void
  onRetry: (messageId: string) => void
  onSend: (text: string) => void
  onSuggestion: (suggestion: AssistantSuggestion) => void
}

type AssistantStoryArgs = AssistantControls & BehaviorArgs

const meta = {
  args: {
    ...assistantControlArgs,
    onAttach: fn(),
    onEnd: fn(),
    onExpandedChange: fn(),
    onHistory: fn(),
    onNewChat: fn(),
    onRetry: fn(),
    onSend: fn(),
    onSuggestion: fn(),
  },
  argTypes: {
    ...assistantControlArgTypes,
    onAttach: { control: false },
    onEnd: { control: false },
    onExpandedChange: { control: false },
    onHistory: { control: false },
    onNewChat: { control: false },
    onRetry: { control: false },
    onSend: { control: false },
    onSuggestion: { control: false },
  },
  component: metaComponent(AssistantPanel),
  decorators: [AssistantCanvas],
  parameters: {
    docs: { story: { height: '720px', inline: false } },
    layout: 'padded',
  },
  render: (args) => <ComposedAssistant {...args} />,
  subcomponents: { AssistantComposer, AssistantSuggestions },
  title: 'Patterns/Chat/Assistant',
} satisfies Meta<AssistantStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <AssistantPanel
      badge
      description="Li o fluxo, a última execução e o que você anexar."
      expanded={false}
      greeting="Oi, Gabriel"
      labels={{ ...assistantPanelPtBr.labels, title: 'Assistente' }}
      messages={[]}
      onAttach={() => {}}
      onEnd={() => {}}
      onExpandedChange={() => {}}
      onHistory={() => {}}
      onNewChat={() => {}}
      onSend={() => {}}
      onSuggestion={() => {}}
      placement="floating"
      suggestions={suggestions}
    />
  ),
}

export const Docked: Story = { args: { placement: 'docked' } }

export const Expanded: Story = { args: { expanded: true } }

export const Conversation: Story = { args: { messages: 'conversation' } }

export const Failed: Story = { args: { messages: 'failed' } }

export const Typing: Story = { args: { typing: true } }

export const WithoutHeaderActions: Story = {
  args: {
    end: false,
    expandToggle: false,
    history: false,
    newChat: false,
  },
}

export const WithoutBadge: Story = { args: { badge: false } }

export const WithoutSuggestions: Story = { args: { suggestions: false } }

export const WithoutAttach: Story = { args: { attach: false } }

export const StandaloneSuggestions: Story = {
  decorators: [ComposerCanvas],
  render: () => (
    <AssistantSuggestions
      {...assistantSuggestionsPtBr}
      suggestions={suggestions}
    />
  ),
}

export const StandaloneComposer: Story = {
  decorators: [ComposerCanvas],
  render: () => (
    <AssistantComposer
      {...assistantComposerPtBr}
      onAttach={() => {}}
      onSend={() => {}}
    />
  ),
}

const AnatomyCanvas: Decorator = (Story) => (
  <div className="h-[38rem] w-96 max-w-full">
    <Story />
  </div>
)

export const Anatomy: Story = {
  decorators: [AnatomyCanvas],
  parameters: { layout: 'centered' },
  render: () => (
    <AssistantPanel
      description={<Slot name="description" />}
      disclaimer={<Slot name="disclaimer" />}
      greeting={<Slot name="greeting" />}
      labels={{ ...assistantPanelPtBr.labels, title: 'labels.title' }}
      messages={[]}
      onAttach={() => {}}
      onEnd={() => {}}
      onExpandedChange={() => {}}
      onHistory={() => {}}
      onNewChat={() => {}}
      onSend={() => {}}
      placeholder="AssistantComposer"
      suggestions={[
        { id: 'first', label: 'AssistantSuggestions: suggestions[0]' },
        { id: 'second', label: 'AssistantSuggestions: suggestions[1]' },
      ]}
    />
  ),
  tags: ['!dev', '!autodocs'],
}

export const ConversationAnatomy: Story = {
  decorators: [AnatomyCanvas],
  parameters: { layout: 'centered' },
  render: () => (
    <AssistantPanel
      disclaimer={<Slot name="disclaimer" />}
      labels={{ ...assistantPanelPtBr.labels, title: 'labels.title' }}
      messages={[
        { id: 'user', role: 'user', text: 'messages: role "user"' },
        {
          id: 'assistant',
          role: 'assistant',
          text: 'messages: role "assistant"',
        },
        {
          error: true,
          id: 'error',
          role: 'assistant',
          text: 'messages: error',
        },
      ]}
      onAttach={() => {}}
      onEnd={() => {}}
      onExpandedChange={() => {}}
      onHistory={() => {}}
      onNewChat={() => {}}
      onRetry={() => {}}
      onSend={() => {}}
      placeholder="AssistantComposer"
      typing
    />
  ),
  tags: ['!dev', '!autodocs'],
}

const timeout = 5000

const panel = (canvasElement: HTMLElement, name = 'Assistente') =>
  within(canvasElement).getByRole('region', { name })

const composerInput = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('textbox', {
    name: 'Mensagem para o assistente',
  })

const pointAt = async (element: HTMLElement) => {
  const { height, left, top, width } = element.getBoundingClientRect()
  await userEvent.pointer({
    coords: { clientX: left + width / 2, clientY: top + height / 2 },
    target: element,
  })
}

const pointAway = () =>
  userEvent.pointer({
    coords: { clientX: innerWidth - 8, clientY: innerHeight - 8 },
    target: document.body,
  })

const closeTooltips = async (trigger = document.activeElement) => {
  if (trigger instanceof HTMLElement && trigger.isConnected) {
    await userEvent.unhover(trigger)
  }
  await pointAway()
  await waitFor(
    () =>
      expect(document.querySelector('[data-slot="tooltip-popup"]')).toBeNull(),
    { timeout },
  )
}

const headerActionNames = [
  'Nova conversa',
  'Histórico',
  'Expandir',
  'Minimizar',
  'Encerrar',
]

export const DockedByDefault: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onSend }) => (
    <AssistantPanel {...assistantPanelPtBr} messages={[]} onSend={onSend} />
  ),
  play: async ({ canvasElement }) => {
    const root = panel(canvasElement)
    await expect(root.tagName).toBe('SECTION')
    await expect(root).toHaveAttribute('data-slot', 'assistant-panel')
    await expect(root).toHaveAttribute('data-placement', 'docked')
    await expect(root).toHaveAttribute('data-expanded', 'false')
    await expect(
      within(root).getByRole('heading', { level: 2, name: 'Assistente' }),
    ).toBeVisible()
  },
}

export const FloatingOverItsContainer: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedAssistant {...assistantControlArgs} expanded />,
  play: async ({ canvasElement }) => {
    const root = panel(canvasElement)
    await expect(root).toHaveAttribute('data-placement', 'floating')
    await expect(root).toHaveAttribute('data-expanded', 'true')
    await expect(getComputedStyle(root).position).toBe('absolute')
    const frame = (root.parentElement as HTMLElement).getBoundingClientRect()
    const box = root.getBoundingClientRect()
    await expect(frame.right - box.right).toBe(16)
    await expect(frame.bottom - box.bottom).toBe(16)
  },
}

export const EmptyStateGreets: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedAssistant {...assistantControlArgs} />,
  play: async ({ canvasElement }) => {
    const canvas = within(panel(canvasElement))
    await expect(canvas.getByText('Oi, Gabriel')).toBeVisible()
    await expect(
      canvas.getByText('Li o fluxo, a última execução e o que você anexar.'),
    ).toBeVisible()
    const list = canvas.getByRole('region', { name: 'Experimente perguntar' })
    await expect(within(list).getAllByRole('button')).toHaveLength(
      suggestions.length,
    )
    await expect(canvas.queryByRole('log')).toBeNull()
  },
}

export const SuggestionCallsOnSuggestion: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onSuggestion }) => (
    <ComposedAssistant {...assistantControlArgs} onSuggestion={onSuggestion} />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(panel(canvasElement)).getByRole('button', {
        name: 'Quais passos foram pulados?',
      }),
    )
    await expect(args.onSuggestion).toHaveBeenCalledOnce()
    await expect(args.onSuggestion).toHaveBeenLastCalledWith(suggestions[1])
  },
}

export const SuggestionsHiddenWithoutItems: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedAssistant {...assistantControlArgs} suggestions={false} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(panel(canvasElement))
    await expect(canvas.getByText('Oi, Gabriel')).toBeVisible()
    await expect(canvas.queryByText('Experimente perguntar')).toBeNull()
  },
}

export const MessagesReplaceEmptyState: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedAssistant {...assistantControlArgs} messages="conversation" />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(panel(canvasElement))
    await expect(canvas.queryByText('Oi, Gabriel')).toBeNull()
    await expect(canvas.queryByText('Experimente perguntar')).toBeNull()
    const log = canvas.getByRole('log', { name: 'Mensagens do assistente' })
    await expect(log).toBeVisible()
    await expect(
      within(log).getByText('Dá para aumentar o limite?'),
    ).toBeVisible()
  },
}

export const TypingAfterLastMessage: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedAssistant
      {...assistantControlArgs}
      messages="conversation"
      typing
    />
  ),
  play: async ({ canvasElement }) => {
    const log = within(panel(canvasElement)).getByRole('log', {
      name: 'Mensagens do assistente',
    })
    const status = await within(log).findByRole('status')
    await expect(status).toHaveTextContent('O assistente está digitando')
    await waitFor(() => expect(status).toBeVisible(), { timeout })
    const lastMessage = within(log).getByText(/Abra o passo, vá em Build/)
    await expect(
      lastMessage.compareDocumentPosition(status) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  },
}

export const FailedAnswerRetries: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onRetry }) => (
    <ComposedAssistant
      {...assistantControlArgs}
      messages="failed"
      onRetry={onRetry}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(panel(canvasElement))
    const alert = canvas.getByRole('alert')
    await expect(alert).toHaveTextContent('Não consegui responder agora.')
    await expect(alert.closest('[data-slot="chat-message"]')).toHaveAttribute(
      'data-error',
      'true',
    )
    await userEvent.click(
      canvas.getByRole('button', { name: 'Tentar de novo' }),
    )
    await expect(args.onRetry).toHaveBeenCalledOnce()
    await expect(args.onRetry).toHaveBeenLastCalledWith('m-error')
  },
}

export const RetryNeedsCallback: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedAssistant
      {...assistantControlArgs}
      messages="failed"
      retry={false}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(panel(canvasElement))
    await expect(canvas.getByRole('alert')).toHaveTextContent(
      'Não consegui responder agora.',
    )
    await expect(
      canvas.queryByRole('button', { name: 'Tentar de novo' }),
    ).toBeNull()
  },
}

export const HeaderActionsNeedCallbacks: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onSend }) => (
    <AssistantPanel {...assistantPanelPtBr} messages={[]} onSend={onSend} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(panel(canvasElement))
    for (const name of headerActionNames) {
      await expect(canvas.queryByRole('button', { name })).toBeNull()
    }
  },
}

export const HeaderActionsCallCallbacks: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onEnd, onExpandedChange, onHistory, onNewChat }) => (
    <ComposedAssistant
      {...assistantControlArgs}
      onEnd={onEnd}
      onExpandedChange={onExpandedChange}
      onHistory={onHistory}
      onNewChat={onNewChat}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(panel(canvasElement))
    await userEvent.click(canvas.getByRole('button', { name: 'Nova conversa' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Histórico' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Expandir' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Encerrar' }))
    await closeTooltips()
    await expect(args.onNewChat).toHaveBeenCalledOnce()
    await expect(args.onHistory).toHaveBeenCalledOnce()
    await expect(args.onExpandedChange).toHaveBeenCalledOnce()
    await expect(args.onExpandedChange).toHaveBeenLastCalledWith(true)
    await expect(args.onEnd).toHaveBeenCalledOnce()
  },
}

export const HeaderActionTooltip: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedAssistant {...assistantControlArgs} />,
  play: async ({ canvasElement }) => {
    const button = within(panel(canvasElement)).getByRole('button', {
      name: 'Histórico',
    })
    await pointAt(button)
    await waitFor(
      () =>
        expect(
          document.querySelector('[data-slot="tooltip-popup"]'),
        ).toHaveTextContent('Histórico'),
      { timeout },
    )
    await closeTooltips(button)
  },
}

export const CompactTogglesToExpand: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onExpandedChange }) => (
    <ComposedAssistant
      {...assistantControlArgs}
      messages="conversation"
      onExpandedChange={onExpandedChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const root = panel(canvasElement)
    await expect(root).toHaveAttribute('data-expanded', 'false')
    await expect(
      within(root).queryByRole('button', { name: 'Minimizar' }),
    ).toBeNull()
    await userEvent.click(
      within(root).getByRole('button', { name: 'Expandir' }),
    )
    await closeTooltips()
    await expect(args.onExpandedChange).toHaveBeenCalledOnce()
    await expect(args.onExpandedChange).toHaveBeenLastCalledWith(true)
  },
}

export const ExpandedTogglesToMinimize: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onExpandedChange }) => (
    <ComposedAssistant
      {...assistantControlArgs}
      expanded
      messages="conversation"
      onExpandedChange={onExpandedChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const root = panel(canvasElement)
    await expect(root).toHaveAttribute('data-expanded', 'true')
    await expect(
      within(root).queryByRole('button', { name: 'Expandir' }),
    ).toBeNull()
    await userEvent.click(
      within(root).getByRole('button', { name: 'Minimizar' }),
    )
    await closeTooltips()
    await expect(args.onExpandedChange).toHaveBeenCalledOnce()
    await expect(args.onExpandedChange).toHaveBeenLastCalledWith(false)
  },
}

export const DefaultCopy: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onSend }) => <AssistantPanel messages={[]} onSend={onSend} />,
  play: async ({ canvasElement }) => {
    const canvas = within(panel(canvasElement, 'Assistant'))
    await expect(canvas.getByText('Beta')).toBeVisible()
    await expect(
      canvas.getByText('Answers can be wrong. Check them before you publish.'),
    ).toBeVisible()
    await expect(
      canvas.getByRole('textbox', { name: 'Message to the assistant' }),
    ).toHaveAttribute('placeholder', 'Ask about this flow…')
  },
}

export const BadgeHidden: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedAssistant {...assistantControlArgs} badge={false} />,
  play: async ({ canvasElement }) => {
    await expect(within(panel(canvasElement)).queryByText('Beta')).toBeNull()
  },
}

export const LabelsOverrideDefaults: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onSend }) => (
    <AssistantPanel
      labels={{
        ...assistantPanelPtBr.labels,
        send: 'Mandar',
        title: 'Copiloto',
      }}
      messages={[]}
      onSend={onSend}
    />
  ),
  play: async ({ canvasElement }) => {
    const root = panel(canvasElement, 'Copiloto')
    await expect(root).toBeVisible()
    await expect(
      within(root).getByRole('button', { name: 'Mandar' }),
    ).toBeVisible()
    await expect(
      within(root).getByRole('textbox', { name: 'Mensagem para o assistente' }),
    ).toBeVisible()
  },
}

export const EnterSendsAndClears: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onSend }) => (
    <ComposedAssistant
      {...assistantControlArgs}
      messages="conversation"
      onSend={onSend}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const input = composerInput(canvasElement)
    await userEvent.type(input, 'Rascunhe um resumo{Enter}')
    await expect(args.onSend).toHaveBeenCalledOnce()
    await expect(args.onSend).toHaveBeenLastCalledWith('Rascunhe um resumo')
    await expect(input).toHaveValue('')
  },
}

export const ShiftEnterBreaksLine: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ComposerCanvas],
  render: ({ onSend }) => (
    <AssistantComposer {...assistantComposerPtBr} onSend={onSend} />
  ),
  play: async ({ args, canvasElement }) => {
    const input = composerInput(canvasElement)
    await userEvent.type(input, 'Primeira{Shift>}{Enter}{/Shift}Segunda')
    await expect(input).toHaveValue('Primeira\nSegunda')
    await expect(args.onSend).not.toHaveBeenCalled()
  },
}

export const SendTrimsAndClears: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ComposerCanvas],
  render: ({ onSend }) => (
    <AssistantComposer {...assistantComposerPtBr} onSend={onSend} />
  ),
  play: async ({ args, canvasElement }) => {
    const input = composerInput(canvasElement)
    await userEvent.type(input, '  Por que falhou?  ')
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Enviar' }),
    )
    await expect(args.onSend).toHaveBeenCalledOnce()
    await expect(args.onSend).toHaveBeenLastCalledWith('Por que falhou?')
    await expect(input).toHaveValue('')
  },
}

export const SendDisabledWhileEmpty: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ComposerCanvas],
  render: ({ onSend }) => (
    <AssistantComposer {...assistantComposerPtBr} onSend={onSend} />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', { name: 'Enviar' }),
    ).toBeDisabled()
  },
}

export const BlankDraftSendsNothing: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ComposerCanvas],
  render: ({ onSend }) => (
    <AssistantComposer {...assistantComposerPtBr} onSend={onSend} />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.type(composerInput(canvasElement), '   {Enter}')
    await expect(args.onSend).not.toHaveBeenCalled()
  },
}

export const AttachHiddenWithoutCallback: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ComposerCanvas],
  render: ({ onSend }) => (
    <AssistantComposer {...assistantComposerPtBr} onSend={onSend} />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).queryByRole('button', { name: 'Anexar contexto' }),
    ).toBeNull()
  },
}

export const AttachCallsOnAttach: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ComposerCanvas],
  render: ({ onAttach, onSend }) => (
    <AssistantComposer
      {...assistantComposerPtBr}
      onAttach={onAttach}
      onSend={onSend}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Anexar contexto' }),
    )
    await closeTooltips()
    await expect(args.onAttach).toHaveBeenCalledOnce()
  },
}

export const PlaceholderFromProp: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ComposerCanvas],
  render: ({ onSend }) => (
    <AssistantComposer
      {...assistantComposerPtBr}
      onSend={onSend}
      placeholder="Pergunte algo"
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(composerInput(canvasElement)).toHaveAttribute(
      'placeholder',
      'Pergunte algo',
    )
  },
}

export const EmptyStateReturnsWhenCleared: Story = {
  tags: ['!dev', '!autodocs'],
  render: function ClearedConversation({ onNewChat, onSend }) {
    const [current, setCurrent] =
      useState<readonly AssistantMessage[]>(messages)
    return (
      <AssistantPanel
        {...assistantPanelPtBr}
        greeting="Oi, Gabriel"
        messages={current}
        onNewChat={() => {
          onNewChat()
          setCurrent([])
        }}
        onSend={onSend}
        placement="floating"
        suggestions={suggestions}
      />
    )
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(panel(canvasElement))
    await expect(
      canvas.getByRole('log', { name: 'Mensagens do assistente' }),
    ).toBeVisible()
    await expect(canvas.queryByText('Oi, Gabriel')).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Nova conversa' }))
    await closeTooltips()
    await expect(args.onNewChat).toHaveBeenCalledOnce()
    await expect(canvas.getByText('Oi, Gabriel')).toBeVisible()
    await expect(
      canvas.getByRole('region', { name: 'Experimente perguntar' }),
    ).toBeVisible()
    await expect(canvas.queryByRole('log')).toBeNull()
  },
}

const noop = () => {}

const answers: Record<string, string> = {
  'why-failed':
    'A chamada ao provedor de dados excedeu o tempo limite de 30 s. O passo tentou duas vezes e foi marcado como falho.',
  skipped:
    'Foram pulados Atualizar CRM e Notificar o time, que dependem do passo que falhou.',
  summary:
    'A execução começou às 14:00, concluiu 3 de 6 passos, falhou em Enriquecer empresa e pulou os 2 seguintes.',
}

function WorkflowAssistant() {
  const [messages, setMessages] = useState<AssistantMessage[]>([])
  const [typing, setTyping] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [open, setOpen] = useState(true)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const ask = (text: string, answer: string) => {
    setMessages((current) => [
      ...current,
      { id: `u${current.length}`, role: 'user', text },
    ])
    setTyping(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setMessages((current) => [
        ...current,
        { id: `a${current.length}`, role: 'assistant', text: answer },
      ])
      setTyping(false)
    }, 300)
  }

  if (!open) return null

  return (
    <AssistantPanel
      {...assistantPanelPtBr}
      description="Li o fluxo Roteamento de leads, a última execução e o que você anexar."
      expanded={expanded}
      greeting="Oi, Gabriel"
      messages={messages}
      onAttach={noop}
      onEnd={() => setOpen(false)}
      onExpandedChange={setExpanded}
      onNewChat={() => setMessages([])}
      onSend={(text) =>
        ask(text, 'Ainda não sei responder isso, mas posso ler o log do passo.')
      }
      onSuggestion={(suggestion) =>
        ask(suggestion.label, answers[suggestion.id] ?? '')
      }
      placement="floating"
      suggestions={suggestions}
      typing={typing}
    />
  )
}

export const Workflow: Story = {
  parameters: { layout: 'padded' },
  decorators: [WorkflowCanvas],
  render: () => <WorkflowAssistant />,
  play: async ({ canvasElement }) => {
    const panel = within(canvasElement).getByRole('region', {
      name: 'Assistente',
    })
    await expect(within(panel).getByText('Oi, Gabriel')).toBeVisible()
    for (const suggestion of suggestions) {
      await expect(
        within(panel).getByRole('button', { name: suggestion.label }),
      ).toBeVisible()
    }
  },
}

export const InspectorSidebar: Story = {
  tags: ['!autodocs'],
  render: () => (
    <div className="ms-auto h-full w-96 border-s">
      <AssistantPanel
        {...assistantPanelPtBr}
        description="Li o passo Enriquecer empresa e as três últimas execuções."
        greeting="Pergunte sobre este passo"
        messages={[]}
        onHistory={noop}
        onNewChat={noop}
        onSend={noop}
        placeholder="Pergunte sobre este passo…"
        suggestions={[
          { id: 'timeout', label: 'Qual tempo limite este passo usa?' },
          { id: 'inputs', label: 'De onde vêm os dados de entrada?' },
        ]}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByText('Pergunte sobre este passo'),
    ).toBeVisible()
  },
}
