import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Command,
  CommandCollection,
  CommandDialog,
  CommandDialogBackdrop,
  CommandDialogPopup,
  CommandDialogPortal,
  CommandDialogTrigger,
  CommandDialogViewport,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
  CommandSeparator,
  CommandShortcut,
} from '@tc96/primitives/command'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { commandControlArgs } from './command-data.ts'
import {
  ComposedCommand,
  DetachedTriggerCommand,
  ShortcutCommand,
} from './command-layouts.tsx'

const onOpenChange = fn()
const onRun = fn()

const { empty, label, trigger } = commandControlArgs

const optionNames = () =>
  screen
    .getAllByRole('option')
    .map(
      (option) =>
        option.firstChild?.textContent ?? option.textContent ?? undefined,
    )

const highlightedNames = () =>
  screen
    .getAllByRole('option')
    .filter((option) => option.hasAttribute('data-highlighted'))
    .map((option) => option.firstChild?.textContent)

const option = (name: RegExp) => screen.getByRole('option', { name })

const search = () => screen.getByRole('combobox', { name: label })

const focusSearch = async () => {
  await userEvent.click(search())
  await expect(search()).toHaveFocus()
}

const openFromTrigger = async (canvasElement: HTMLElement) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: trigger }),
  )
  return screen.findByRole('dialog', { name: label })
}

const closeWithEscape = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
}

const InlineCommand = ({
  disabledItem = false,
  onRun,
  shortcuts = true,
}: {
  disabledItem?: boolean
  onRun?: (value: string) => void
  shortcuts?: boolean
}) => (
  <ComposedCommand
    {...commandControlArgs}
    dialog={false}
    disabledItem={disabledItem}
    onRun={onRun}
    shortcuts={shortcuts}
  />
)

const meta = {
  beforeEach: () => {
    onOpenChange.mockClear()
    onRun.mockClear()
  },
  component: Command,
  parameters: { layout: 'centered' },
  render: () => <ComposedCommand {...commandControlArgs} />,
  subcomponents: {
    CommandCollection,
    CommandDialog,
    CommandDialogBackdrop,
    CommandDialogPopup,
    CommandDialogPortal,
    CommandDialogTrigger,
    CommandDialogViewport,
    CommandEmpty,
    CommandFooter,
    CommandGroup,
    CommandGroupLabel,
    CommandInput,
    CommandItem,
    CommandList,
    CommandPanel,
    CommandSeparator,
    CommandShortcut,
  },
  title: 'Primitives/Command',
} satisfies Meta<typeof Command>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const FlatList: Story = {
  render: () => <ComposedCommand {...commandControlArgs} groups={false} />,
}

export const WithoutSeparators: Story = {
  render: () => <ComposedCommand {...commandControlArgs} separators={false} />,
}

export const WithoutShortcuts: Story = {
  render: () => <ComposedCommand {...commandControlArgs} shortcuts={false} />,
}

export const WithoutPanel: Story = {
  render: () => <ComposedCommand {...commandControlArgs} panel={false} />,
}

export const WithoutFooter: Story = {
  render: () => <ComposedCommand {...commandControlArgs} footer={false} />,
}

export const Inline: Story = {
  render: () => <ComposedCommand {...commandControlArgs} dialog={false} />,
}

export const DetachedTrigger: Story = {
  render: () => <DetachedTriggerCommand />,
}

export const DisabledItem: Story = {
  render: () => <ComposedCommand {...commandControlArgs} disabledItem />,
}

export const Filtered: Story = {
  render: () => <ComposedCommand {...commandControlArgs} query="cal" />,
}

export const NoResults: Story = {
  render: () => <ComposedCommand {...commandControlArgs} query="weather" />,
}

export const GlobalShortcut: Story = {
  render: () => <ShortcutCommand />,
}

export const OpensFromTrigger: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedCommand
      {...commandControlArgs}
      defaultOpen={false}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: trigger })
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(button)
    const dialog = await screen.findByRole('dialog', { name: label })
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await expect(button).toHaveAttribute('data-popup-open')
    await closeWithEscape()
  },
}

export const FocusesSearchOnOpen: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedCommand {...commandControlArgs} defaultOpen={false} />,
  play: async ({ canvasElement }) => {
    const dialog = await openFromTrigger(canvasElement)
    await waitFor(() =>
      expect(
        within(dialog).getByRole('combobox', { name: label }),
      ).toHaveFocus(),
    )
    await closeWithEscape()
  },
}

export const TrapsFocus: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedCommand {...commandControlArgs} defaultOpen={false} />,
  play: async ({ canvasElement }) => {
    const dialog = await openFromTrigger(canvasElement)
    const field = within(dialog).getByRole('combobox', { name: label })
    await waitFor(() => expect(field).toHaveFocus())
    await userEvent.tab()
    await waitFor(() => expect(field).toHaveFocus())
    await userEvent.tab({ shift: true })
    await waitFor(() => expect(field).toHaveFocus())
    await closeWithEscape()
  },
}

export const EscapeRestoresFocus: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedCommand
      {...commandControlArgs}
      defaultOpen={false}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: trigger })
    await openFromTrigger(canvasElement)
    await closeWithEscape()
    await expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
    await waitFor(() => expect(button).toHaveFocus())
  },
}

export const ClosesOnOutsidePress: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedCommand {...commandControlArgs} onOpenChange={onOpenChange} />
  ),
  play: async () => {
    await screen.findByRole('dialog', { name: label })
    const viewport = document.querySelector(
      '[data-slot="command-dialog-viewport"]',
    ) as HTMLElement
    await userEvent.click(viewport)
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'outside-press' }),
    )
  },
}

export const RunKeepsDialogOpen: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedCommand
      {...commandControlArgs}
      onOpenChange={onOpenChange}
      onRun={onRun}
    />
  ),
  play: async () => {
    const dialog = await screen.findByRole('dialog', { name: label })
    await userEvent.click(
      within(dialog).getByRole('option', { name: /Calendar/ }),
    )
    await expect(onRun).toHaveBeenCalledOnce()
    await expect(dialog).toBeVisible()
    await expect(onOpenChange).not.toHaveBeenCalled()
    await closeWithEscape()
  },
}

export const RunClosesControlledDialog: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ShortcutCommand defaultOpen onRun={onRun} />,
  play: async () => {
    const dialog = await screen.findByRole('dialog', { name: label })
    await userEvent.click(
      within(dialog).getByRole('option', { name: /Profile/ }),
    )
    await expect(onRun).toHaveBeenCalledWith('profile')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const DetachedTriggerOpens: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <DetachedTriggerCommand />,
  play: async ({ canvasElement }) => {
    await screen.findByRole('dialog', { name: label })
    await closeWithEscape()
    const button = within(canvasElement).getByRole('button', { name: trigger })
    await userEvent.click(button)
    await waitFor(() =>
      expect(screen.getByRole('dialog', { name: label })).toBeVisible(),
    )
    await expect(button).toHaveAttribute('data-popup-open')
    await closeWithEscape()
  },
}

export const ShortcutToggles: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ShortcutCommand />,
  play: async () => {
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

export const InlineListsWithoutOpening: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(screen.queryByRole('dialog')).toBeNull()
    await expect(canvas.getByRole('listbox')).toBeVisible()
    await expect(canvas.getAllByRole('option')).toHaveLength(6)
  },
}

export const FirstMatchHighlighted: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand />,
  play: async () => {
    await waitFor(() => expect(highlightedNames()).toEqual(['Calendar']))
    await userEvent.type(search(), 'bil')
    await waitFor(() => expect(highlightedNames()).toEqual(['Billing']))
  },
}

export const FiltersAsYouType: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand />,
  play: async () => {
    await expect(screen.getByRole('group', { name: 'Settings' })).toBeVisible()
    await userEvent.type(search(), 'cal')
    await waitFor(() =>
      expect(optionNames()).toEqual(['Calendar', 'Calculator']),
    )
    await expect(
      screen.getByRole('group', { name: 'Suggestions' }),
    ).toBeVisible()
    await expect(screen.queryByRole('group', { name: 'Settings' })).toBeNull()
  },
}

export const FilterMatchesLabelOnly: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand shortcuts />,
  play: async () => {
    await expect(option(/Profile/)).toHaveTextContent('⌘P')
    await userEvent.type(search(), '⌘P')
    await waitFor(() => expect(screen.queryAllByRole('option')).toHaveLength(0))
  },
}

export const EmptyMessageWhenNothingMatches: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand />,
  play: async () => {
    await expect(screen.queryByText(empty)).toBeNull()
    await userEvent.type(search(), 'weather')
    const status = await screen.findByRole('status')
    await expect(status).toHaveTextContent(empty)
    await expect(status).toHaveAttribute('data-slot', 'command-empty')
    await expect(screen.queryAllByRole('option')).toHaveLength(0)
  },
}

export const MarksEmptyList: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand />,
  play: async () => {
    const list = screen.getByRole('listbox')
    await expect(list).not.toHaveAttribute('data-empty')
    await expect(search()).not.toHaveAttribute('data-list-empty')
    await userEvent.type(search(), 'weather')
    await waitFor(() => expect(list).toHaveAttribute('data-empty'))
    await expect(search()).toHaveAttribute('data-list-empty')
  },
}

export const ArrowKeysMoveHighlight: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand />,
  play: async () => {
    await focusSearch()
    await waitFor(() => expect(highlightedNames()).toEqual(['Calendar']))
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(highlightedNames()).toEqual(['Search emoji']))
    await userEvent.keyboard('{ArrowUp}')
    await waitFor(() => expect(highlightedNames()).toEqual(['Calendar']))
  },
}

export const ArrowKeysWrap: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand />,
  play: async () => {
    await focusSearch()
    await waitFor(() => expect(highlightedNames()).toEqual(['Calendar']))
    await userEvent.keyboard('{ArrowUp}')
    await waitFor(() =>
      expect(highlightedNames()).toEqual(['Keyboard shortcuts']),
    )
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(highlightedNames()).toEqual(['Calendar']))
  },
}

export const EnterRunsHighlighted: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand onRun={onRun} />,
  play: async () => {
    await userEvent.type(search(), 'pro')
    await waitFor(() => expect(highlightedNames()).toEqual(['Profile']))
    await userEvent.keyboard('{Enter}')
    await expect(onRun).toHaveBeenCalledOnce()
    await expect(onRun).toHaveBeenLastCalledWith('profile')
  },
}

export const ClickRunsItem: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand onRun={onRun} />,
  play: async () => {
    await userEvent.click(option(/Calculator/))
    await expect(onRun).toHaveBeenCalledOnce()
    await expect(onRun).toHaveBeenLastCalledWith('calculator')
  },
}

export const RunLeavesQuery: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand onRun={onRun} />,
  play: async () => {
    await userEvent.type(search(), 'pro')
    await waitFor(() => expect(highlightedNames()).toEqual(['Profile']))
    await userEvent.keyboard('{Enter}')
    await expect(onRun).toHaveBeenCalledOnce()
    await expect(search()).toHaveValue('pro')
  },
}

export const DisabledItemExposed: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand disabledItem />,
  play: async () => {
    await expect(option(/Billing/)).toHaveAttribute('aria-disabled', 'true')
    await expect(option(/Billing/)).toHaveAttribute('data-disabled')
    await expect(option(/Profile/)).not.toHaveAttribute('aria-disabled')
  },
}

export const DisabledItemHighlightable: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand disabledItem />,
  play: async () => {
    await focusSearch()
    await waitFor(() => expect(highlightedNames()).toEqual(['Calendar']))
    await userEvent.keyboard('{ArrowUp}{ArrowUp}')
    await waitFor(() => expect(highlightedNames()).toEqual(['Billing']))
  },
}

export const EnterSkipsDisabledItem: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand disabledItem onRun={onRun} />,
  play: async () => {
    await focusSearch()
    await waitFor(() => expect(highlightedNames()).toEqual(['Calendar']))
    await userEvent.keyboard('{ArrowUp}{ArrowUp}')
    await waitFor(() => expect(highlightedNames()).toEqual(['Billing']))
    await userEvent.keyboard('{Enter}')
    await expect(onRun).not.toHaveBeenCalled()
  },
}

export const PressSkipsDisabledItem: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand disabledItem onRun={onRun} />,
  play: async () => {
    const billing = option(/Billing/)
    await expect(getComputedStyle(billing).pointerEvents).toBe('none')
    billing.click()
    await expect(onRun).not.toHaveBeenCalled()
  },
}

export const GroupsNamedByLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlineCommand />,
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
