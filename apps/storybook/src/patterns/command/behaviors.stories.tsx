import type { Meta, StoryObj } from '@storybook/react-vite'
import { Command } from '@tc96/patterns'
import {
  expect,
  fireEvent,
  fn,
  mocked,
  screen,
  waitFor,
  within,
} from 'storybook/test'
import {
  type CommandStoryArgs,
  ComposedCommand,
  commandArgs,
  DetachedTriggerCommand,
  InlineCommand,
  ShortcutCommand,
} from './command-fixtures'

const meta = {
  args: { ...commandArgs, onOpenChange: fn(), onRun: fn() },
  beforeEach: ({ args }) => {
    if (args.onOpenChange) mocked(args.onOpenChange).mockClear()
    if (args.onRun) mocked(args.onRun).mockClear()
  },
  component: Command,
  render: (args) => <ComposedCommand {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Command/Behaviors',
} satisfies Meta<CommandStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

const { empty, label, trigger } = commandArgs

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

export const OpensFromTrigger: Story = {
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
    await closeWithEscape(userEvent)
  },
}

export const FocusesSearchOnOpen: Story = {
  args: { defaultOpen: false },
  play: async ({ canvasElement, userEvent }) => {
    const dialog = await openFromTrigger(canvasElement, userEvent)
    await waitFor(() =>
      expect(
        within(dialog).getByRole('combobox', { name: label }),
      ).toHaveFocus(),
    )
    await closeWithEscape(userEvent)
  },
}

export const TrapsFocus: Story = {
  args: { defaultOpen: false },
  play: async ({ canvasElement, userEvent }) => {
    const dialog = await openFromTrigger(canvasElement, userEvent)
    const field = within(dialog).getByRole('combobox', { name: label })
    await waitFor(() => expect(field).toHaveFocus())
    await userEvent.tab()
    await waitFor(() => expect(field).toHaveFocus())
    await userEvent.tab({ shift: true })
    await waitFor(() => expect(field).toHaveFocus())
    await closeWithEscape(userEvent)
  },
}

export const EscapeRestoresFocus: Story = {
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
  },
}

export const ClosesOnOutsidePress: Story = {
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
}

export const RunKeepsDialogOpen: Story = {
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
}

export const RunClosesControlledDialog: Story = {
  render: (args) => <ShortcutCommand defaultOpen onRun={args.onRun} />,
  play: async ({ args, userEvent }) => {
    const dialog = await screen.findByRole('dialog', { name: label })
    await userEvent.click(
      within(dialog).getByRole('option', { name: /Profile/ }),
    )
    await expect(args.onRun).toHaveBeenCalledWith('profile')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(screen.queryByRole('dialog')).toBeNull()
  },
}

export const DetachedTriggerOpens: Story = {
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
}

export const ShortcutToggles: Story = {
  render: () => <ShortcutCommand />,
  play: async ({ userEvent }) => {
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.keyboard('{Control>}k{/Control}')
    const dialog = await screen.findByRole('dialog', { name: label })
    await waitFor(() =>
      expect(
        within(dialog).getByRole('combobox', { name: label }),
      ).toHaveFocus(),
    )
    await userEvent.keyboard('{Control>}k{/Control}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const InlineListsWithoutOpeningTheDialog: Story = {
  render: (args) => <InlineCommand onRun={args.onRun} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(screen.queryByRole('dialog')).toBeNull()
    await expect(canvas.getByRole('listbox')).toBeVisible()
    await expect(canvas.getAllByRole('option')).toHaveLength(6)
  },
}

export const FirstMatchIsHighlighted: Story = {
  render: (args) => <InlineCommand onRun={args.onRun} />,
  play: async ({ userEvent }) => {
    await waitFor(() => expect(highlightedName()).toBe('Calendar'))
    await userEvent.type(search(), 'bil')
    await waitFor(() => expect(highlightedName()).toBe('Billing'))
  },
}

export const FiltersAsYouType: Story = {
  render: (args) => <InlineCommand onRun={args.onRun} />,
  play: async ({ userEvent }) => {
    await expect(screen.getByRole('group', { name: 'Settings' })).toBeVisible()
    await userEvent.type(search(), 'cal')
    await waitFor(() =>
      expect(
        screen
          .getAllByRole('option')
          .map((item) => item.firstChild?.textContent),
      ).toEqual(['Calendar', 'Calculator']),
    )
    await expect(
      screen.getByRole('group', { name: 'Suggestions' }),
    ).toBeVisible()
    await expect(screen.queryByRole('group', { name: 'Settings' })).toBeNull()
  },
}

export const FilterMatchesTheLabelOnly: Story = {
  render: (args) => <InlineCommand onRun={args.onRun} shortcuts />,
  play: async ({ userEvent }) => {
    await expect(option(/Profile/)).toHaveTextContent('⌘P')
    await userEvent.type(search(), '⌘P')
    await waitFor(() => expect(screen.queryAllByRole('option')).toHaveLength(0))
  },
}

export const EmptyMessageWhenNothingMatches: Story = {
  render: (args) => <InlineCommand onRun={args.onRun} />,
  play: async ({ userEvent }) => {
    await expect(screen.queryByText(empty)).toBeNull()
    await userEvent.type(search(), 'weather')
    const status = await screen.findByRole('status')
    await expect(status).toHaveTextContent(empty)
    await expect(screen.queryAllByRole('option')).toHaveLength(0)
  },
}

export const ArrowKeysMoveTheHighlight: Story = {
  render: (args) => <InlineCommand onRun={args.onRun} />,
  play: async ({ userEvent }) => {
    await focusSearch(userEvent)
    await waitFor(() => expect(highlightedName()).toBe('Calendar'))
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(highlightedName()).toBe('Search emoji'))
    await userEvent.keyboard('{ArrowUp}')
    await waitFor(() => expect(highlightedName()).toBe('Calendar'))
  },
}

export const ArrowKeysWrapTheHighlight: Story = {
  render: (args) => <InlineCommand onRun={args.onRun} />,
  play: async ({ userEvent }) => {
    await focusSearch(userEvent)
    await waitFor(() => expect(highlightedName()).toBe('Calendar'))
    await userEvent.keyboard('{ArrowUp}')
    await waitFor(() => expect(highlightedName()).toBe('Keyboard shortcuts'))
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(highlightedName()).toBe('Calendar'))
  },
}

export const EnterRunsTheHighlightedItem: Story = {
  render: (args) => <InlineCommand onRun={args.onRun} />,
  play: async ({ args, userEvent }) => {
    await userEvent.type(search(), 'pro')
    await waitFor(() => expect(highlightedName()).toBe('Profile'))
    await userEvent.keyboard('{Enter}')
    await expect(args.onRun).toHaveBeenCalledOnce()
    await expect(args.onRun).toHaveBeenLastCalledWith('profile')
  },
}

export const ClickRunsTheItem: Story = {
  render: (args) => <InlineCommand onRun={args.onRun} />,
  play: async ({ args, userEvent }) => {
    await userEvent.click(option(/Calculator/))
    await expect(args.onRun).toHaveBeenCalledOnce()
    await expect(args.onRun).toHaveBeenLastCalledWith('calculator')
  },
}

export const RunLeavesTheQuery: Story = {
  render: (args) => <InlineCommand onRun={args.onRun} />,
  play: async ({ args, userEvent }) => {
    await userEvent.type(search(), 'pro')
    await waitFor(() => expect(highlightedName()).toBe('Profile'))
    await userEvent.keyboard('{Enter}')
    await expect(args.onRun).toHaveBeenCalledOnce()
    await expect(search()).toHaveValue('pro')
  },
}

export const DisabledItemIsSkippedByEnter: Story = {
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
}

export const PressSkipsDisabledItem: Story = {
  render: (args) => <InlineCommand disabledItem onRun={args.onRun} />,
  play: async ({ args }) => {
    const billing = option(/Billing/)
    await expect(billing).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(billing)
    await expect(args.onRun).not.toHaveBeenCalled()
  },
}

export const GroupsAreNamedByTheirLabel: Story = {
  render: (args) => <InlineCommand onRun={args.onRun} />,
  play: async () => {
    for (const [name, first] of [
      ['Suggestions', 'Calendar'],
      ['Settings', 'Profile'],
    ] as const) {
      const group = screen.getByRole('group', { name })
      await expect(
        within(group).getAllByRole('option')[0]?.firstChild?.textContent,
      ).toBe(first)
    }
  },
}
