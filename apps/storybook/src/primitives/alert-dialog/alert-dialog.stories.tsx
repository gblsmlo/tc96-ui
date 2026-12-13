import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@tc96/primitives/alert-dialog'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { alertDialogControlArgs } from './alert-dialog-controls.ts'
import {
  BodyBetweenHeaderAndFooterAlertDialog,
  ComposedAlertDialog,
  DetachedTriggerAlertDialog,
  NestedAlertDialog,
} from './alert-dialog-layouts.tsx'

const { cancelLabel, confirmLabel, description, title, trigger } =
  alertDialogControlArgs

const mobile = { viewport: { isRotated: false, value: 'mobile2' } }

const onConfirm = fn()

const resetConfirm = () => {
  onConfirm.mockClear()
}

const closeDialogs = async () => {
  while (screen.queryAllByRole('alertdialog').length > 0) {
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
  }
}

const popupOf = (dialog: HTMLElement) =>
  dialog.closest('[data-slot="alert-dialog-popup"]') as HTMLElement

// The popup is portalled to `body`: inline on the docs page it would cover the page.
const meta = {
  args: { defaultOpen: true, onOpenChange: fn() },
  component: AlertDialog,
  parameters: { docs: { story: { height: '420px', inline: false } } },
  render: ({ defaultOpen, onOpenChange }) => (
    <ComposedAlertDialog
      {...alertDialogControlArgs}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    />
  ),
  subcomponents: {
    AlertDialogClose,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogPopup,
    AlertDialogTitle,
    AlertDialogTrigger,
  },
  title: 'Primitives/AlertDialog',
} satisfies Meta<typeof AlertDialog>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const BodyBetweenHeaderAndFooter: Story = {
  render: () => <BodyBetweenHeaderAndFooterAlertDialog />,
}

export const DetachedTrigger: Story = {
  render: () => <DetachedTriggerAlertDialog />,
}

export const InsideDialog: Story = {
  render: () => <NestedAlertDialog />,
}

export const OpensFromTrigger: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange }) => (
    <ComposedAlertDialog
      {...alertDialogControlArgs}
      defaultOpen={false}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: trigger })
    await expect(screen.queryByRole('alertdialog')).toBeNull()
    await userEvent.click(button)
    const dialog = await screen.findByRole('alertdialog')
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await expect(button).toHaveAttribute('data-popup-open')
  },
}

export const NamedByTitle: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedAlertDialog {...alertDialogControlArgs} />,
  play: async () => {
    const dialog = await screen.findByRole('alertdialog', { name: title })
    await expect(dialog).toHaveAccessibleDescription(description)
    await expect(dialog).toHaveAttribute('data-slot', 'alert-dialog-popup')
    await closeDialogs()
  },
}

export const FocusStaysInside: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedAlertDialog {...alertDialogControlArgs} defaultOpen={false} />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: trigger }),
    )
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
    await closeDialogs()
  },
}

export const IgnoresOutsidePress: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange }) => (
    <ComposedAlertDialog
      {...alertDialogControlArgs}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ args }) => {
    const dialog = await screen.findByRole('alertdialog')
    const viewport = document.querySelector(
      '[data-slot="alert-dialog-viewport"]',
    ) as HTMLElement
    await userEvent.click(viewport)
    await userEvent.click(document.body)
    await expect(dialog).toBeVisible()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await closeDialogs()
  },
}

export const EscapeRestoresFocus: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange }) => (
    <ComposedAlertDialog
      {...alertDialogControlArgs}
      defaultOpen={false}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: trigger })
    await userEvent.click(button)
    await screen.findByRole('alertdialog')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
    await waitFor(() => expect(button).toHaveFocus())
  },
}

export const Actions: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetConfirm,
  render: ({ onOpenChange }) => (
    <ComposedAlertDialog
      {...alertDialogControlArgs}
      onConfirm={onConfirm}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const dialog = await screen.findByRole('alertdialog')
    await userEvent.click(
      within(dialog).getByRole('button', { name: cancelLabel }),
    )
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    await expect(onConfirm).not.toHaveBeenCalled()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'close-press' }),
    )
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: trigger }),
    )
    const reopened = await screen.findByRole('alertdialog')
    await userEvent.click(
      within(reopened).getByRole('button', { name: confirmLabel }),
    )
    await expect(onConfirm).toHaveBeenCalledOnce()
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
  },
}

export const BareFooterDropsSurface: Story = {
  render: () => (
    <ComposedAlertDialog {...alertDialogControlArgs} footerVariant="bare" />
  ),
  play: async () => {
    const dialog = await screen.findByRole('alertdialog')
    const footer = dialog.querySelector(
      '[data-slot="alert-dialog-footer"]',
    ) as HTMLElement
    const style = getComputedStyle(footer)
    await expect(style.borderTopWidth).toBe('0px')
    await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)')
    await expect(style.paddingTop).toBe('0px')
    await expect(style.paddingBottom).toBe('24px')
    await closeDialogs()
  },
}

export const BottomStickOnMobile: Story = {
  tags: ['!dev', '!autodocs'],
  globals: mobile,
  render: () => <ComposedAlertDialog {...alertDialogControlArgs} />,
  play: async () => {
    const popup = popupOf(await screen.findByRole('alertdialog'))
    await waitFor(() =>
      expect(popup.getBoundingClientRect().bottom).toBeCloseTo(
        window.innerHeight,
        0,
      ),
    )
    const box = popup.getBoundingClientRect()
    await expect(box.left).toBe(0)
    await expect(box.width).toBeCloseTo(document.documentElement.clientWidth, 0)
    await closeDialogs()
  },
}

export const FloatsWithoutBottomStick: Story = {
  tags: ['!dev', '!autodocs'],
  globals: mobile,
  render: () => (
    <ComposedAlertDialog
      {...alertDialogControlArgs}
      bottomStickOnMobile={false}
    />
  ),
  play: async () => {
    const popup = popupOf(await screen.findByRole('alertdialog'))
    await waitFor(() =>
      expect(popup.getBoundingClientRect().left).toBeGreaterThan(0),
    )
    const box = popup.getBoundingClientRect()
    await expect(box.bottom).toBeLessThan(window.innerHeight)
    await expect(box.right).toBeLessThan(document.documentElement.clientWidth)
    await closeDialogs()
  },
}

export const NestedClosesAlone: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <NestedAlertDialog />,
  play: async () => {
    const parent = await screen.findByRole('dialog', { name: 'Parent dialog' })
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

export const NoDescriptionLeavesItUndescribed: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedAlertDialog {...alertDialogControlArgs} description="" />
  ),
  play: async () => {
    const dialog = await screen.findByRole('alertdialog', { name: title })
    await expect(dialog).not.toHaveAttribute('aria-describedby')
    await closeDialogs()
  },
}

export const FocusLandsOnConfirmWithoutCancel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedAlertDialog {...alertDialogControlArgs} cancel={false} />
  ),
  play: async () => {
    const dialog = await screen.findByRole('alertdialog', { name: title })
    await expect(within(dialog).getAllByRole('button')).toHaveLength(1)
    await waitFor(() =>
      expect(
        within(dialog).getByRole('button', { name: confirmLabel }),
      ).toHaveFocus(),
    )
    await closeDialogs()
  },
}

export const DetachedTriggerReopens: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <DetachedTriggerAlertDialog />,
  play: async ({ canvasElement }) => {
    await screen.findByRole('alertdialog', { name: title })
    await closeDialogs()
    const button = within(canvasElement).getByRole('button', { name: trigger })
    await userEvent.click(button)
    await screen.findByRole('alertdialog', { name: title })
    await expect(button).toHaveAttribute('data-popup-open')
    await closeDialogs()
    await waitFor(() => expect(button).toHaveFocus())
  },
}
