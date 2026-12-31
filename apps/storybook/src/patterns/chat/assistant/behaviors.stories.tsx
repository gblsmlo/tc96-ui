import { AssistantComposer, AssistantPanel } from '@tc96/patterns'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import { assistantComposerPtBr } from './fixtures/assistant-texts.ts'
import {
  AssistantCanvas,
  assistantSuggestions,
  ComposerCanvas,
} from './assistant-fixtures'
import {
  assistantArgs,
  type AssistantStoryArgs,
  ComposedAssistant,
} from './assistant-harness'

const meta = preview.type<{ args: Required<AssistantStoryArgs> }>().meta({
  args: {
    ...assistantArgs,
    onAttach: fn(),
    onEnd: fn(),
    onExpandedChange: fn(),
    onHistory: fn(),
    onNewChat: fn(),
    onRetry: fn(),
    onSend: fn(),
    onSuggestion: fn(),
  },
  component: metaComponent<Required<AssistantStoryArgs>>(AssistantPanel),
  decorators: [AssistantCanvas],
  parameters: { layout: 'padded' },
  render: (args) => <ComposedAssistant {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Chat/Assistant/Behaviors',
})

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

export const SuggestionCallsOnSuggestion = meta.story({
  args: { messages: 'empty' },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(panel(canvasElement)).getByRole('button', {
        name: 'Quais passos foram pulados?',
      }),
    )
    await expect(args.onSuggestion).toHaveBeenCalledOnce()
    await expect(args.onSuggestion).toHaveBeenLastCalledWith(
      assistantSuggestions[1],
    )
  },
})

export const FailedAnswerRetries = meta.story({
  args: { messages: 'failed' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(panel(canvasElement))
    const alert = canvas.getByRole('alert')
    await expect(alert).toHaveTextContent('Não consegui responder agora.')
    await expect(alert.closest('[data-slot="chat-message"]')).toHaveAttribute(
      'data-error',
      'true',
    )
    await userEvent.click(
      canvas.getByRole('button', { name: 'Tentar novamente' }),
    )
    await expect(args.onRetry).toHaveBeenCalledOnce()
    await expect(args.onRetry).toHaveBeenLastCalledWith('m-error')
  },
})

export const HeaderActionsCallCallbacks = meta.story({
  args: { messages: 'empty' },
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
})

export const HeaderActionTooltip = meta.story({
  args: { messages: 'empty' },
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
    await expect(
      document.querySelector('[data-slot="tooltip-popup"]'),
    ).toHaveTextContent('Histórico')
    await closeTooltips(button)
  },
})

export const ExpandedPanelReportsMinimize = meta.story({
  args: { expanded: true },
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
})

export const EnterSendsAndClears = meta.story({
  play: async ({ args, canvasElement }) => {
    const input = composerInput(canvasElement)
    await userEvent.type(input, 'Rascunhe um resumo{Enter}')
    await expect(args.onSend).toHaveBeenCalledOnce()
    await expect(args.onSend).toHaveBeenLastCalledWith('Rascunhe um resumo')
    await expect(input).toHaveValue('')
  },
})

export const ShiftEnterBreaksLine = meta.story({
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
})

export const SendTrimsAndClears = meta.story({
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
})

export const BlankDraftSendsNothing = meta.story({
  decorators: [ComposerCanvas],
  render: ({ onSend }) => (
    <AssistantComposer {...assistantComposerPtBr} onSend={onSend} />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.type(composerInput(canvasElement), '   {Enter}')
    await expect(args.onSend).not.toHaveBeenCalled()
  },
})

export const AttachCallsOnAttach = meta.story({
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
})
