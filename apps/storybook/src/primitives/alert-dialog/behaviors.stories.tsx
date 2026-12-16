import type { Meta, StoryObj } from '@storybook/react-vite'
import { AlertDialog } from '@tc96/primitives/alert-dialog'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import {
  AlertDialogInsideDialog,
  type AlertDialogStoryArgs,
  alertDialogArgs,
  ComposedAlertDialog,
  DetachedTriggerAlertDialog,
  mobileViewport,
} from './alert-dialog-fixtures.tsx'

const { cancelLabel, confirmLabel, description, title, trigger } =
  alertDialogArgs

const meta = {
  title: 'Primitives/AlertDialog/Behaviors',
  component: AlertDialog,
  tags: ['!autodocs'],
  args: { ...alertDialogArgs, onConfirm: fn(), onOpenChange: fn() },
  render: (args) => <ComposedAlertDialog {...args} />,
} satisfies Meta<AlertDialogStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

const closeDialogs = async (user: {
  keyboard: (text: string) => Promise<unknown>
}) => {
  while (screen.queryAllByRole('alertdialog').length > 0) {
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
  }
}

const settledBox = async (dialog: HTMLElement) => {
  const popup = dialog.closest(
    '[data-slot="alert-dialog-popup"]',
  ) as HTMLElement
  await waitFor(() => expect(popup).toBeVisible())
  await Promise.all(
    popup
      .getAnimations({ subtree: true })
      .map((animation) => animation.finished),
  )
  return popup.getBoundingClientRect()
}

export const OpensFromTrigger: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await expect(screen.queryByRole('alertdialog')).toBeNull()
    await userEvent.click(button)
    const dialog = await screen.findByRole('alertdialog')
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await expect(button).toHaveAttribute('data-popup-open')
    await closeDialogs(userEvent)
  },
}

export const NamedByTitle: Story = {
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    await expect(
      await screen.findByRole('alertdialog', { name: title }),
    ).toBeVisible()
    await closeDialogs(userEvent)
  },
}

export const DescribedByDescription: Story = {
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    const dialog = await screen.findByRole('alertdialog')
    await expect(dialog).toHaveAccessibleDescription(description)
    await closeDialogs(userEvent)
  },
}

export const NoDescriptionLeavesItUndescribed: Story = {
  args: { defaultOpen: true, description: '' },
  play: async ({ userEvent }) => {
    const dialog = await screen.findByRole('alertdialog', { name: title })
    await expect(dialog).not.toHaveAttribute('aria-describedby')
    await closeDialogs(userEvent)
  },
}

export const FocusMovesToCancelOnOpen: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: trigger }))
    const dialog = await screen.findByRole('alertdialog')
    const cancel = within(dialog).getByRole('button', { name: cancelLabel })
    await waitFor(() => expect(cancel).toHaveFocus())
    await expect(cancel).toHaveFocus()
    await closeDialogs(userEvent)
  },
}

export const FocusLandsOnConfirmWithoutCancel: Story = {
  args: { cancelLabel: '', defaultOpen: true },
  play: async ({ userEvent }) => {
    const dialog = await screen.findByRole('alertdialog', { name: title })
    await expect(within(dialog).getAllByRole('button')).toHaveLength(1)
    const confirm = within(dialog).getByRole('button', { name: confirmLabel })
    await waitFor(() => expect(confirm).toHaveFocus())
    await expect(confirm).toHaveFocus()
    await closeDialogs(userEvent)
  },
}

export const FocusStaysInside: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: trigger }))
    const dialog = await screen.findByRole('alertdialog')
    const cancel = within(dialog).getByRole('button', { name: cancelLabel })
    const confirm = within(dialog).getByRole('button', { name: confirmLabel })
    await waitFor(() => expect(cancel).toHaveFocus())
    await userEvent.tab()
    await waitFor(() => expect(confirm).toHaveFocus())
    await userEvent.tab()
    await waitFor(() => expect(cancel).toHaveFocus())
    await userEvent.tab({ shift: true })
    await waitFor(() => expect(confirm).toHaveFocus())
    await closeDialogs(userEvent)
  },
}

export const IgnoresOutsidePress: Story = {
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    const dialog = await screen.findByRole('alertdialog')
    const viewport = document.querySelector(
      '[data-slot="alert-dialog-viewport"]',
    ) as HTMLElement
    await userEvent.click(viewport)
    await userEvent.click(document.body)
    await expect(dialog).toBeVisible()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await closeDialogs(userEvent)
  },
}

export const ClosesOnEscape: Story = {
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    const dialog = await screen.findByRole('alertdialog')
    await waitFor(() =>
      expect(
        within(dialog).getByRole('button', { name: cancelLabel }),
      ).toHaveFocus(),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
  },
}

export const ReturnsFocusToTriggerOnClose: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    await screen.findByRole('alertdialog')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    await waitFor(() => expect(button).toHaveFocus())
  },
}

export const CancelClosesWithoutConfirming: Story = {
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    const dialog = await screen.findByRole('alertdialog')
    await userEvent.click(
      within(dialog).getByRole('button', { name: cancelLabel }),
    )
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'close-press' }),
    )
    await expect(args.onConfirm).not.toHaveBeenCalled()
  },
}

export const ConfirmCallsOnConfirmAndCloses: Story = {
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    const dialog = await screen.findByRole('alertdialog')
    await userEvent.click(
      within(dialog).getByRole('button', { name: confirmLabel }),
    )
    await expect(args.onConfirm).toHaveBeenCalledOnce()
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'close-press' }),
    )
  },
}

export const SpansBottomEdgeOnMobile: Story = {
  args: { defaultOpen: true },
  globals: mobileViewport,
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('alertdialog'))
    await expect(box.bottom).toBeCloseTo(window.innerHeight, 0)
    await expect(box.left).toBe(0)
    await expect(box.width).toBeCloseTo(document.documentElement.clientWidth, 0)
    await closeDialogs(userEvent)
  },
}

export const FloatsInsideMarginsOnMobileWhenNotStuck: Story = {
  args: { bottomStickOnMobile: false, defaultOpen: true },
  globals: mobileViewport,
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('alertdialog'))
    await expect(box.left).toBeGreaterThan(0)
    await expect(box.bottom).toBeLessThan(window.innerHeight)
    await expect(box.right).toBeLessThan(document.documentElement.clientWidth)
    await closeDialogs(userEvent)
  },
}

export const EscapeClosesOnlyTheNestedDialog: Story = {
  render: (args) => <AlertDialogInsideDialog {...args} />,
  play: async ({ userEvent }) => {
    const parent = await screen.findByRole('dialog', {
      name: 'Project settings',
    })
    await userEvent.click(within(parent).getByRole('button', { name: trigger }))
    const dialog = await screen.findByRole('alertdialog', { name: title })
    await expect(dialog).toHaveAttribute('data-nested')
    await waitFor(() =>
      expect(parent).toHaveAttribute('data-nested-dialog-open'),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    await expect(parent).toBeVisible()
    await expect(parent).not.toHaveAttribute('data-nested-dialog-open')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const DetachedTriggerOpensIt: Story = {
  render: (args) => <DetachedTriggerAlertDialog {...args} />,
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await expect(screen.queryByRole('alertdialog')).toBeNull()
    await userEvent.click(button)
    await screen.findByRole('alertdialog', { name: title })
    await expect(button).toHaveAttribute('data-popup-open')
    await closeDialogs(userEvent)
    await waitFor(() => expect(button).toHaveFocus())
  },
}
