import { Popover } from '@tc96/primitives/popover'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedPopover,
  type PopoverStoryArgs,
  popoverArgs,
  AnchoredPopover,
  DetachedTriggersPopover,
  hintLabel,
  PasswordHintPopover,
  PopoverRoom,
} from './popover-fixtures.tsx'

const { description, title, trigger } = popoverArgs

const meta = preview.type<{ args: PopoverStoryArgs }>().meta({
  title: 'Primitives/Popover/Behaviors',
  component: Popover,
  tags: ['!autodocs'],
  args: { ...popoverArgs, onOpenChange: fn() },
  render: (args) => <ComposedPopover {...args} />,
})

const reason = (value: string) => expect.objectContaining({ reason: value })

const closed = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

const closePopover = async (user: {
  keyboard: (text: string) => Promise<unknown>
}) => {
  await user.keyboard('{Escape}')
  await closed()
}

const settledBox = async (popup: HTMLElement) => {
  await waitFor(() => expect(popup).toBeVisible())
  await Promise.all(
    popup
      .getAnimations({ subtree: true })
      .map((animation) => animation.finished),
  )
  return popup.getBoundingClientRect()
}

export const OpensOnClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await expect(screen.queryByRole('dialog')).toBeNull()
    await expect(button).toHaveAttribute('aria-haspopup', 'dialog')
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(button)
    const popup = await screen.findByRole('dialog')
    await waitFor(() => expect(popup).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      reason('trigger-press'),
    )
    await expect(button).toHaveAttribute('aria-expanded', 'true')
    await closePopover(userEvent)
  },
})

export const TakesItsNameFromTheTitle = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    const popup = await screen.findByRole('dialog', { name: title })
    await expect(
      within(popup).getByRole('heading', { level: 2, name: title }),
    ).toBeVisible()
    await closePopover(userEvent)
  },
})

export const TakesItsDescriptionFromTheDescription = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    const popup = await screen.findByRole('dialog')
    await expect(popup).toHaveAccessibleDescription(description)
    await closePopover(userEvent)
  },
})

export const OpensFromTheKeyboardWithFocusInside = meta.story({
  args: { closeButton: true },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    const popup = await screen.findByRole('dialog')
    const close = within(popup).getByRole('button', { name: 'Close' })
    await waitFor(() => expect(close).toHaveFocus())
    await expect(close).toHaveFocus()
    await closePopover(userEvent)
  },
})

export const ClosesFromCloseButton = meta.story({
  args: { defaultOpen: true, closeButton: true },
  play: async ({ args, userEvent }) => {
    const popup = await screen.findByRole('dialog')
    await userEvent.click(within(popup).getByRole('button', { name: 'Close' }))
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('close-press'),
    )
  },
})

export const ReturnsFocusToTriggerOnCloseButton = meta.story({
  args: { closeButton: true },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    const popup = await screen.findByRole('dialog')
    await userEvent.click(within(popup).getByRole('button', { name: 'Close' }))
    await closed()
    await waitFor(() => expect(button).toHaveFocus())
  },
})

export const ClosesOnTriggerPress = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    await screen.findByRole('dialog')
    await userEvent.click(button)
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('trigger-press'),
    )
  },
})

export const ClosesOnEscape = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    await screen.findByRole('dialog')
    await userEvent.keyboard('{Escape}')
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('escape-key'),
    )
  },
})

export const ReturnsFocusToTriggerOnEscape = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    await screen.findByRole('dialog')
    await userEvent.keyboard('{Escape}')
    await closed()
    await waitFor(() => expect(button).toHaveFocus())
  },
})

export const ClosesOnOutsidePress = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    await screen.findByRole('dialog')
    await userEvent.click(document.body)
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('outside-press'),
    )
  },
})

export const ClosesWhenFocusLeaves = meta.story({
  args: { closeButton: true },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    const popup = await screen.findByRole('dialog')
    const close = within(popup).getByRole('button', { name: 'Close' })
    await waitFor(() => expect(close).toHaveFocus())
    await userEvent.tab()
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('focus-out'),
    )
  },
})

export const KeepsFocusInsideWhenModal = meta.story({
  args: { closeButton: true, modal: true },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    const popup = await screen.findByRole('dialog')
    const close = within(popup).getByRole('button', { name: 'Close' })
    await waitFor(() => expect(close).toHaveFocus())
    await userEvent.tab()
    await waitFor(() => expect(close).toHaveFocus())
    await userEvent.tab({ shift: true })
    await waitFor(() => expect(close).toHaveFocus())
    await expect(args.onOpenChange).toHaveBeenCalledOnce()
    await expect(close).toHaveFocus()
    await closePopover(userEvent)
  },
})

export const OpensOnHover = meta.story({
  render: (args) => <PasswordHintPopover {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('button', { name: hintLabel }))
    const popup = await screen.findByRole('dialog', { name: hintLabel })
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      reason('trigger-hover'),
    )
    await waitFor(() => expect(popup).toBeVisible())
    await expect(popup).toBeVisible()
    await closePopover(userEvent)
  },
})

export const ClosesWhenThePointerLeaves = meta.story({
  render: (args) => <PasswordHintPopover {...args} />,
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: hintLabel })
    await userEvent.hover(button)
    await screen.findByRole('dialog', { name: hintLabel })
    await userEvent.unhover(button)
    await userEvent.hover(canvas.getByLabelText('Password'))
    await closed()
    await expect(screen.queryByRole('dialog')).toBeNull()
  },
})

export const SitsAboveTheTriggerFromItsStart = meta.story({
  args: { align: 'start', side: 'top', sideOffset: 16 },
  decorators: [PopoverRoom],
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    const box = await settledBox(await screen.findByRole('dialog'))
    const anchor = button.getBoundingClientRect()
    await expect(anchor.top - box.bottom).toBeCloseTo(16, 0)
    await expect(box.left).toBeCloseTo(anchor.left, 0)
    await closePopover(userEvent)
  },
})

export const MovesOnePopupBetweenTriggers = meta.story({
  render: () => <DetachedTriggersPopover />,
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole('button', { name: 'First trigger' })
    const second = canvas.getByRole('button', { name: 'Second trigger' })
    await userEvent.click(second)
    const popup = await screen.findByRole('dialog', { name: 'Second panel' })
    await expect(second).toHaveAttribute('aria-expanded', 'true')
    await expect(first).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(first)
    await waitFor(() =>
      expect(screen.getByRole('dialog', { name: 'First panel' })).toBeVisible(),
    )
    await expect(first).toHaveAttribute('aria-expanded', 'true')
    await expect(screen.getAllByRole('dialog')).toHaveLength(1)
    await expect(screen.getByRole('dialog')).toBe(popup)
    await closePopover(userEvent)
  },
})

export const LinesUpWithItsAnchor = meta.story({
  decorators: [PopoverRoom],
  render: (args) => <AnchoredPopover {...args} />,
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    const box = await settledBox(await screen.findByRole('dialog'))
    const anchor = canvas.getByText('Anchor').getBoundingClientRect()
    await expect(box.top).toBeGreaterThan(anchor.bottom)
    await expect(box.left).toBeLessThan(button.getBoundingClientRect().left)
    await expect(box.left).toBeCloseTo(anchor.left, 0)
    await closePopover(userEvent)
  },
})
