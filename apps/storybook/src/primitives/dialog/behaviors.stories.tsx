import { Dialog } from '@tc96/primitives/dialog'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedDialog,
  DetachedTriggerDialog,
  DialogInsideDialog,
  type DialogStoryArgs,
  dialogArgs,
  mobileViewport,
  ScrollingPanelDialog,
} from './dialog-fixtures.tsx'

const { actionLabel, cancelLabel, description, title, trigger } = dialogArgs

const meta = preview.type<{ args: DialogStoryArgs }>().meta({
  title: 'Primitives/Dialog/Behaviors',
  component: Dialog,
  tags: ['!autodocs'],
  args: { ...dialogArgs, onAction: fn(), onOpenChange: fn() },
  render: (args) => <ComposedDialog {...args} />,
})

const closed = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

const closeDialogs = async (user: {
  keyboard: (text: string) => Promise<unknown>
}) => {
  while (screen.queryAllByRole('dialog').length > 0) {
    await user.keyboard('{Escape}')
    await closed()
  }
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

export const OpensFromTrigger = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(button)
    const dialog = await screen.findByRole('dialog')
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await expect(button).toHaveAttribute('data-popup-open')
    await closeDialogs(userEvent)
  },
})

export const TakesItsNameFromTheTitle = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    await expect(
      await screen.findByRole('dialog', { name: title }),
    ).toBeVisible()
    await closeDialogs(userEvent)
  },
})

export const TakesItsDescriptionFromTheDescription = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    const dialog = await screen.findByRole('dialog')
    await expect(dialog).toHaveAccessibleDescription(description)
    await closeDialogs(userEvent)
  },
})

export const FocusMovesInsideOnOpen = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: trigger }))
    const dialog = await screen.findByRole('dialog')
    const cancel = within(dialog).getByRole('button', { name: cancelLabel })
    await waitFor(() => expect(cancel).toHaveFocus())
    await expect(cancel).toHaveFocus()
    await closeDialogs(userEvent)
  },
})

export const FocusStaysInside = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: trigger }))
    const dialog = await screen.findByRole('dialog')
    const cancel = within(dialog).getByRole('button', { name: cancelLabel })
    const action = within(dialog).getByRole('button', { name: actionLabel })
    const close = within(dialog).getByRole('button', { name: 'Close' })
    await waitFor(() => expect(cancel).toHaveFocus())
    await userEvent.tab()
    await waitFor(() => expect(action).toHaveFocus())
    await userEvent.tab()
    await waitFor(() => expect(close).toHaveFocus())
    await userEvent.tab()
    await waitFor(() => expect(cancel).toHaveFocus())
    await userEvent.tab({ shift: true })
    await waitFor(() => expect(close).toHaveFocus())
    await expect(close).toHaveFocus()
    await closeDialogs(userEvent)
  },
})

export const ClosesOnOutsidePress = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    await settledBox(await screen.findByRole('dialog'))
    await userEvent.click(document.elementFromPoint(5, 5) as Element)
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'outside-press' }),
    )
  },
})

export const ClosesOnEscape = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    const dialog = await screen.findByRole('dialog')
    await waitFor(() =>
      expect(
        within(dialog).getByRole('button', { name: cancelLabel }),
      ).toHaveFocus(),
    )
    await userEvent.keyboard('{Escape}')
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
  },
})

export const ClosesFromCloseButton = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    const dialog = await screen.findByRole('dialog')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'close-press' }),
    )
  },
})

export const CancelCloses = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    const dialog = await screen.findByRole('dialog')
    await userEvent.click(
      within(dialog).getByRole('button', { name: cancelLabel }),
    )
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'close-press' }),
    )
  },
})

export const ActionLeavesItOpen = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    const dialog = await screen.findByRole('dialog')
    await userEvent.click(
      within(dialog).getByRole('button', { name: actionLabel }),
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await expect(dialog).toBeVisible()
    await closeDialogs(userEvent)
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

export const ReturnsFocusToTriggerOnCloseButton = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    const dialog = await screen.findByRole('dialog')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
    await closed()
    await waitFor(() => expect(button).toHaveFocus())
  },
})

export const LeavesOutCloseButtonWhenTurnedOff = meta.story({
  args: { defaultOpen: true, showCloseButton: false },
  play: async ({ userEvent }) => {
    const dialog = await screen.findByRole('dialog')
    await expect(
      within(dialog).getByRole('button', { name: cancelLabel }),
    ).toBeVisible()
    await expect(
      within(dialog).queryByRole('button', { name: 'Close' }),
    ).toBeNull()
    await closeDialogs(userEvent)
  },
})

export const ScrollsOnlyThePanel = meta.story({
  args: { defaultOpen: true },
  render: (args) => <ScrollingPanelDialog {...args} />,
  play: async ({ userEvent }) => {
    const dialog = await screen.findByRole('dialog')
    const box = await settledBox(dialog)
    const heading = within(dialog).getByRole('heading', { name: title })
    const action = within(dialog).getByRole('button', { name: actionLabel })
    const last = within(dialog).getByText(/^Section 30 /)
    const headingTop = heading.getBoundingClientRect().top
    const actionTop = action.getBoundingClientRect().top
    await expect(box.bottom).toBeLessThanOrEqual(window.innerHeight)
    await expect(last.getBoundingClientRect().top).toBeGreaterThan(actionTop)
    last.scrollIntoView({ block: 'nearest' })
    await waitFor(() =>
      expect(last.getBoundingClientRect().bottom).toBeLessThan(actionTop),
    )
    await expect(heading.getBoundingClientRect().top).toBe(headingTop)
    await expect(action.getBoundingClientRect().top).toBe(actionTop)
    await closeDialogs(userEvent)
  },
})

export const DetachedTriggerOpensIt = meta.story({
  render: (args) => <DetachedTriggerDialog {...args} />,
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(button)
    await screen.findByRole('dialog', { name: title })
    await expect(button).toHaveAttribute('data-popup-open')
    await closeDialogs(userEvent)
    await waitFor(() => expect(button).toHaveFocus())
  },
})

export const EscapeClosesOnlyTheNestedDialog = meta.story({
  render: (args) => <DialogInsideDialog {...args} />,
  play: async ({ userEvent }) => {
    const parent = await screen.findByRole('dialog', {
      name: 'Project settings',
    })
    await userEvent.click(within(parent).getByRole('button', { name: trigger }))
    const child = await screen.findByRole('dialog', { name: title })
    await waitFor(() => expect(child).toBeVisible())
    await expect(child).toHaveAttribute('data-nested')
    await waitFor(() =>
      expect(parent).toHaveAttribute('data-nested-dialog-open'),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: title })).toBeNull(),
    )
    await waitFor(() =>
      expect(parent).not.toHaveAttribute('data-nested-dialog-open'),
    )
    await expect(parent).toBeVisible()
    await closeDialogs(userEvent)
  },
})

export const SpansBottomEdgeOnMobile = meta.story({
  args: { defaultOpen: true },
  globals: mobileViewport,
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.bottom).toBeCloseTo(window.innerHeight, 0)
    await expect(box.left).toBe(0)
    await expect(box.width).toBeCloseTo(document.documentElement.clientWidth, 0)
    await closeDialogs(userEvent)
  },
})

export const FloatsInsideMarginsOnMobileWhenNotStuck = meta.story({
  args: { bottomStickOnMobile: false, defaultOpen: true },
  globals: mobileViewport,
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.left).toBeGreaterThan(0)
    await expect(box.bottom).toBeLessThan(window.innerHeight)
    await expect(box.right).toBeLessThan(document.documentElement.clientWidth)
    await closeDialogs(userEvent)
  },
})
