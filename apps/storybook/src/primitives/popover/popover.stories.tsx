import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Popover,
  PopoverClose,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@tc96/primitives/popover'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { PopoverRoom } from './popover-frame.tsx'
import {
  AnchoredPopover,
  ComposedPopover,
  DetachedTriggersPopover,
  PasswordHintPopover,
  popoverControlArgs,
} from './popover-layouts.tsx'

const { description, title, trigger } = popoverControlArgs

const getTrigger = (canvasElement: HTMLElement, name = trigger) =>
  within(canvasElement).getByRole('button', { name })

const openPopover = async (canvasElement: HTMLElement) => {
  await userEvent.click(getTrigger(canvasElement))
  return screen.findByRole('dialog')
}

const closed = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

const closePopover = async () => {
  await userEvent.keyboard('{Escape}')
  await closed()
}

const reason = (value: string) => expect.objectContaining({ reason: value })

const meta = {
  args: { defaultOpen: false, onOpenChange: fn() },
  argTypes: { onOpenChange: { control: false } },
  component: Popover,
  parameters: { layout: 'centered' },
  render: ({ defaultOpen, modal, onOpenChange }) => (
    <ComposedPopover
      {...popoverControlArgs}
      defaultOpen={defaultOpen}
      modal={modal}
      onOpenChange={onOpenChange}
    />
  ),
  subcomponents: {
    PopoverClose,
    PopoverDescription,
    PopoverPopup,
    PopoverTitle,
    PopoverTrigger,
  },
  title: 'Primitives/Popover',
} satisfies Meta<typeof Popover>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const button = getTrigger(canvasElement)
    await expect(screen.queryByRole('dialog')).toBeNull()
    await expect(button).toHaveAttribute('aria-haspopup', 'dialog')
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    const popup = await openPopover(canvasElement)
    await waitFor(() => expect(popup).toBeVisible())
    await expect(button).toHaveAttribute('aria-expanded', 'true')
    await expect(button).toHaveAttribute('data-popup-open')
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      reason('trigger-press'),
    )
    await expect(screen.getByRole('dialog', { name: title })).toBe(popup)
    await expect(popup).toHaveAccessibleDescription(description)
    await expect(
      within(popup).getByRole('heading', { level: 2, name: title }),
    ).toBeInTheDocument()
    await closePopover()
  },
}

export const WithCloseButton: Story = {
  render: ({ onOpenChange }) => (
    <ComposedPopover
      {...popoverControlArgs}
      closeButton
      defaultOpen={false}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const button = getTrigger(canvasElement)
    button.focus()
    await userEvent.keyboard('{Enter}')
    const popup = await screen.findByRole('dialog')
    const close = within(popup).getByRole('button', { name: 'Close' })
    await waitFor(() => expect(close).toHaveFocus())
    await userEvent.click(close)
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('close-press'),
    )
    await waitFor(() => expect(button).toHaveFocus())
  },
}

export const WithoutDescription: Story = {
  render: ({ onOpenChange }) => (
    <ComposedPopover
      {...popoverControlArgs}
      defaultOpen={false}
      description=""
      onOpenChange={onOpenChange}
    />
  ),
}

export const WithoutTitle: Story = {
  render: ({ onOpenChange }) => (
    <ComposedPopover
      {...popoverControlArgs}
      defaultOpen={false}
      onOpenChange={onOpenChange}
      title=""
    />
  ),
}

export const Modal: Story = {
  args: { modal: true },
  render: ({ modal, onOpenChange }) => (
    <ComposedPopover
      {...popoverControlArgs}
      closeButton
      defaultOpen={false}
      modal={modal}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const popup = await openPopover(canvasElement)
    const close = within(popup).getByRole('button', { name: 'Close' })
    await waitFor(() => expect(close).toHaveFocus())
    await userEvent.tab()
    await waitFor(() => expect(close).toHaveFocus())
    await userEvent.tab({ shift: true })
    await waitFor(() => expect(close).toHaveFocus())
    await expect(popup).toBeVisible()
    await expect(args.onOpenChange).toHaveBeenCalledTimes(1)
    await closePopover()
  },
}

export const OpensOnHover: Story = {
  render: ({ onOpenChange }) => (
    <PasswordHintPopover defaultOpen={false} onOpenChange={onOpenChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const button = getTrigger(canvasElement, 'Password requirements')
    await userEvent.hover(button)
    const popup = await screen.findByRole('dialog', {
      name: 'Password requirements',
    })
    await waitFor(() => expect(popup).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      reason('trigger-hover'),
    )
    await userEvent.unhover(button)
    await userEvent.hover(within(canvasElement).getByLabelText('Password'))
    await closed()
  },
}

export const Placement: Story = {
  decorators: [PopoverRoom],
  render: () => (
    <ComposedPopover
      {...popoverControlArgs}
      align="start"
      defaultOpen={false}
      side="top"
      sideOffset={16}
    />
  ),
  play: async ({ canvasElement }) => {
    const button = getTrigger(canvasElement)
    const popup = await openPopover(canvasElement)
    await waitFor(() => expect(popup).toHaveAttribute('data-side', 'top'))
    await expect(popup).toHaveAttribute('data-align', 'start')
    await waitFor(() => {
      const anchor = button.getBoundingClientRect()
      const box = popup.getBoundingClientRect()
      expect(anchor.top - box.bottom).toBeCloseTo(16, 0)
      expect(box.left).toBeCloseTo(anchor.left, 0)
    })
    await closePopover()
  },
}

export const DetachedTriggers: Story = {
  render: () => <DetachedTriggersPopover defaultOpen={false} />,
  play: async ({ canvasElement }) => {
    const first = getTrigger(canvasElement, 'First trigger')
    const second = getTrigger(canvasElement, 'Second trigger')
    await userEvent.click(second)
    const popup = await screen.findByRole('dialog', { name: 'Second panel' })
    await expect(second).toHaveAttribute('aria-expanded', 'true')
    await expect(first).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(first)
    await waitFor(() =>
      expect(screen.getByRole('dialog', { name: 'First panel' })).toBeVisible(),
    )
    await expect(screen.getAllByRole('dialog')).toHaveLength(1)
    await expect(screen.getByRole('dialog')).toBe(popup)
    await expect(first).toHaveAttribute('aria-expanded', 'true')
    await closePopover()
  },
}

export const WithAnchor: Story = {
  decorators: [PopoverRoom],
  render: () => <AnchoredPopover defaultOpen={false} />,
  play: async ({ canvasElement }) => {
    const anchor = within(canvasElement).getByTestId('popover-anchor')
    const button = getTrigger(canvasElement)
    const popup = await openPopover(canvasElement)
    await waitFor(() => {
      const box = popup.getBoundingClientRect()
      const target = anchor.getBoundingClientRect()
      expect(box.left).toBeCloseTo(target.left, 0)
      expect(box.top).toBeGreaterThan(target.bottom)
      expect(box.left).toBeLessThan(button.getBoundingClientRect().left)
    })
    await closePopover()
  },
}

export const TriggerCloses: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    await openPopover(canvasElement)
    await userEvent.click(getTrigger(canvasElement))
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('trigger-press'),
    )
  },
}

export const EscapeRestoresFocus: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const button = getTrigger(canvasElement)
    await openPopover(canvasElement)
    await userEvent.keyboard('{Escape}')
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('escape-key'),
    )
    await waitFor(() => expect(button).toHaveFocus())
  },
}

export const ClosesOnOutsidePress: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    await openPopover(canvasElement)
    await userEvent.click(document.body)
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('outside-press'),
    )
  },
}

export const ClosesOnFocusOut: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange }) => (
    <ComposedPopover
      {...popoverControlArgs}
      closeButton
      defaultOpen={false}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const popup = await openPopover(canvasElement)
    const close = within(popup).getByRole('button', { name: 'Close' })
    await waitFor(() => expect(close).toHaveFocus())
    await userEvent.tab()
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('focus-out'),
    )
  },
}
