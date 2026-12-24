import { Command } from '@tc96/patterns'
import { expect, fireEvent, fn, screen, waitFor, within } from 'storybook/test'
import {
  type CommandStoryArgs,
  ComposedCommand,
  commandArgs,
  DetachedTriggerCommand,
  InlineCommand,
} from './command-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: CommandStoryArgs }>().meta({
  args: { ...commandArgs, onOpenChange: fn(), onRun: fn() },
  component: Command,
  render: (args) => <ComposedCommand {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Command/Behaviors',
})

const { label, trigger } = commandArgs

const highlightedName = () =>
  screen
    .getAllByRole('option')
    .find((item) => item.hasAttribute('data-highlighted'))?.firstChild
    ?.textContent

const option = (name: RegExp) => screen.getByRole('option', { name })

const search = () => screen.getByRole('combobox', { name: label })

const focusSearch = async (userEvent: {
  click: (element: Element) => Promise<void>
}) => {
  await userEvent.click(search())
  await expect(search()).toHaveFocus()
}

const openFromTrigger = async (
  canvasElement: HTMLElement,
  userEvent: { click: (element: Element) => Promise<void> },
) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: trigger }),
  )
  return screen.findByRole('dialog', { name: label })
}

const closeWithEscape = async (userEvent: {
  keyboard: (keys: string) => Promise<void>
}) => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
}

export const OpensFromTriggerWithTheSearchFocused = meta.story({
  args: { defaultOpen: false },
  play: async ({ args, canvasElement, userEvent }) => {
    const button = within(canvasElement).getByRole('button', { name: trigger })
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(button)
    const dialog = await screen.findByRole('dialog', { name: label })
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    const field = within(dialog).getByRole('combobox', { name: label })
    await waitFor(() => expect(field).toHaveFocus())
    await expect(field).toHaveFocus()
    await closeWithEscape(userEvent)
  },
})

export const TrapsFocus = meta.story({
  args: { defaultOpen: false },
  play: async ({ canvasElement, userEvent }) => {
    const dialog = await openFromTrigger(canvasElement, userEvent)
    const field = within(dialog).getByRole('combobox', { name: label })
    await waitFor(() => expect(field).toHaveFocus())
    await userEvent.tab()
    await waitFor(() => expect(field).toHaveFocus())
    await userEvent.tab({ shift: true })
    await waitFor(() => expect(field).toHaveFocus())
    await expect(field).toHaveFocus()
    await closeWithEscape(userEvent)
  },
})

export const EscapeRestoresFocus = meta.story({
  args: { defaultOpen: false },
  play: async ({ args, canvasElement, userEvent }) => {
    const button = within(canvasElement).getByRole('button', { name: trigger })
    await openFromTrigger(canvasElement, userEvent)
    await closeWithEscape(userEvent)
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
    await waitFor(() => expect(button).toHaveFocus())
    await expect(button).toHaveFocus()
  },
})

export const ClosesOnOutsidePress = meta.story({
  play: async ({ args, userEvent }) => {
    await screen.findByRole('dialog', { name: label })
    const viewport = document.querySelector(
      '[data-slot="command-dialog-viewport"]',
    ) as HTMLElement
    await userEvent.click(viewport)
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'outside-press' }),
    )
  },
})

export const RunKeepsDialogOpen = meta.story({
  play: async ({ args, userEvent }) => {
    const dialog = await screen.findByRole('dialog', { name: label })
    await userEvent.click(
      within(dialog).getByRole('option', { name: /Calendar/ }),
    )
    await expect(args.onRun).toHaveBeenCalledOnce()
    await expect(dialog).toBeVisible()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await closeWithEscape(userEvent)
  },
})

export const DetachedTriggerOpens = meta.story({
  render: () => <DetachedTriggerCommand />,
  play: async ({ canvasElement, userEvent }) => {
    await screen.findByRole('dialog', { name: label })
    await closeWithEscape(userEvent)
    const button = within(canvasElement).getByRole('button', { name: trigger })
    await userEvent.click(button)
    await waitFor(() =>
      expect(screen.getByRole('dialog', { name: label })).toBeVisible(),
    )
    await expect(screen.getByRole('dialog', { name: label })).toBeVisible()
    await closeWithEscape(userEvent)
    await expect(screen.queryByRole('dialog')).toBeNull()
  },
})

export const FirstMatchIsHighlighted = meta.story({
  render: (args) => <InlineCommand onRun={args.onRun} />,
  play: async ({ userEvent }) => {
    await waitFor(() => expect(highlightedName()).toBe('Calendar'))
    await userEvent.type(search(), 'bil')
    await waitFor(() => expect(highlightedName()).toBe('Billing'))
    await expect(highlightedName()).toBe('Billing')
  },
})

export const FilterMatchesTheLabelOnly = meta.story({
  render: (args) => <InlineCommand onRun={args.onRun} shortcuts />,
  play: async ({ userEvent }) => {
    await expect(option(/Profile/)).toHaveTextContent('⌘P')
    await userEvent.type(search(), '⌘P')
    await waitFor(() => expect(screen.queryAllByRole('option')).toHaveLength(0))
    await expect(screen.queryAllByRole('option')).toHaveLength(0)
  },
})

export const ArrowKeysWrapTheHighlight = meta.story({
  render: (args) => <InlineCommand onRun={args.onRun} />,
  play: async ({ userEvent }) => {
    await focusSearch(userEvent)
    await waitFor(() => expect(highlightedName()).toBe('Calendar'))
    await userEvent.keyboard('{ArrowUp}')
    await waitFor(() => expect(highlightedName()).toBe('Keyboard shortcuts'))
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(highlightedName()).toBe('Calendar'))
    await expect(highlightedName()).toBe('Calendar')
  },
})

export const EnterRunsTheHighlightedItemAndKeepsTheQuery = meta.story({
  render: (args) => <InlineCommand onRun={args.onRun} />,
  play: async ({ args, userEvent }) => {
    await userEvent.type(search(), 'pro')
    await waitFor(() => expect(highlightedName()).toBe('Profile'))
    await userEvent.keyboard('{Enter}')
    await expect(args.onRun).toHaveBeenCalledOnce()
    await expect(args.onRun).toHaveBeenLastCalledWith('profile')
    await expect(search()).toHaveValue('pro')
  },
})

export const ClickRunsTheItem = meta.story({
  render: (args) => <InlineCommand onRun={args.onRun} />,
  play: async ({ args, userEvent }) => {
    await userEvent.click(option(/Calculator/))
    await expect(args.onRun).toHaveBeenCalledOnce()
    await expect(args.onRun).toHaveBeenLastCalledWith('calculator')
  },
})

export const DisabledItemIgnoresEnter = meta.story({
  render: (args) => <InlineCommand disabledItem onRun={args.onRun} />,
  play: async ({ args, userEvent }) => {
    await expect(option(/Billing/)).toHaveAttribute('aria-disabled', 'true')
    await focusSearch(userEvent)
    await waitFor(() => expect(highlightedName()).toBe('Calendar'))
    await userEvent.keyboard('{ArrowUp}{ArrowUp}')
    await waitFor(() => expect(highlightedName()).toBe('Billing'))
    await userEvent.keyboard('{Enter}')
    await expect(args.onRun).not.toHaveBeenCalled()
  },
})

export const DisabledItemIgnoresClicks = meta.story({
  render: (args) => <InlineCommand disabledItem onRun={args.onRun} />,
  play: async ({ args }) => {
    const billing = option(/Billing/)
    await expect(billing).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(billing)
    await expect(args.onRun).not.toHaveBeenCalled()
  },
})
