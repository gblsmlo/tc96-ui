import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
} from '@tc96/primitives/dialog'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  ComposedDialog,
  DetachedTriggerDialog,
  dialogControlArgs,
  NestedDialog,
  ScrollingPanelDialog,
} from './dialog-layouts.tsx'

const { actionLabel, cancelLabel, description, title, trigger } =
  dialogControlArgs

const onAction = fn()

const mobile = { viewport: { isRotated: false, value: 'mobile2' } }

const popupOf = (dialog: HTMLElement) =>
  dialog.closest('[data-slot="dialog-popup"]') as HTMLElement

const panelViewportOf = (dialog: HTMLElement) =>
  dialog.querySelector('[data-slot="scroll-area-viewport"]') as HTMLElement

const closed = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

const closeWithEscape = async () => {
  await userEvent.keyboard('{Escape}')
  await closed()
}

const openFrom = async (canvasElement: HTMLElement) => {
  const button = within(canvasElement).getByRole('button', { name: trigger })
  await userEvent.click(button)
  const dialog = await screen.findByRole('dialog')
  await waitFor(() => expect(dialog).toBeVisible())
  return { button, dialog }
}

const meta = {
  args: { defaultOpen: false, onOpenChange: fn() },
  argTypes: { onOpenChange: { control: false } },
  beforeEach: () => {
    onAction.mockClear()
  },
  component: Dialog,
  parameters: { layout: 'centered' },
  render: ({ defaultOpen, onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    />
  ),
  subcomponents: {
    DialogBackdrop,
    DialogClose,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogPanel,
    DialogPopup,
    DialogPortal,
    DialogTitle,
    DialogTrigger,
    DialogViewport,
  },
  title: 'Primitives/Dialog',
} satisfies Meta<typeof Dialog>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    await expect(screen.queryByRole('dialog')).toBeNull()
    const { button, dialog } = await openFrom(canvasElement)
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await expect(button).toHaveAttribute('data-popup-open')
    await expect(dialog).toHaveAccessibleName(title)
    await expect(dialog).toHaveAccessibleDescription(description)
    await closeWithEscape()
  },
}

export const WithoutDescription: Story = {
  render: ({ onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      defaultOpen={false}
      description=""
      onOpenChange={onOpenChange}
    />
  ),
}

export const WithoutPanel: Story = {
  render: ({ onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      body=""
      defaultOpen={false}
      onOpenChange={onOpenChange}
    />
  ),
}

export const WithoutFooter: Story = {
  render: ({ onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      defaultOpen={false}
      footer={false}
      onOpenChange={onOpenChange}
    />
  ),
}

export const BareFooter: Story = {
  render: ({ onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      defaultOpen={false}
      footerVariant="bare"
      onOpenChange={onOpenChange}
    />
  ),
}

export const WithoutCloseButton: Story = {
  render: ({ onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      defaultOpen={false}
      onOpenChange={onOpenChange}
      showCloseButton={false}
    />
  ),
  play: async ({ canvasElement }) => {
    const { dialog } = await openFrom(canvasElement)
    await expect(
      within(dialog).queryByRole('button', { name: 'Close' }),
    ).toBeNull()
    await expect(
      within(dialog).getByRole('button', { name: cancelLabel }),
    ).toBeVisible()
    await closeWithEscape()
  },
}

export const ScrollingPanel: Story = {
  render: () => <ScrollingPanelDialog defaultOpen={false} />,
  play: async ({ canvasElement }) => {
    const { dialog } = await openFrom(canvasElement)
    const viewport = panelViewportOf(dialog)
    await waitFor(() =>
      expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight),
    )
    const box = popupOf(dialog).getBoundingClientRect()
    await expect(box.bottom).toBeLessThanOrEqual(window.innerHeight)
    await expect(
      within(dialog).getByRole('button', { name: actionLabel }),
    ).toBeVisible()
    await expect(
      within(dialog).getByRole('heading', { name: title }),
    ).toBeVisible()
    await waitFor(() =>
      expect(getComputedStyle(viewport).maskImage).toContain('gradient'),
    )
    await closeWithEscape()
  },
}

export const ScrollFadeOff: Story = {
  render: () => <ScrollingPanelDialog defaultOpen={false} scrollFade={false} />,
  play: async ({ canvasElement }) => {
    const { dialog } = await openFrom(canvasElement)
    const viewport = panelViewportOf(dialog)
    await waitFor(() =>
      expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight),
    )
    await expect(getComputedStyle(viewport).maskImage).toBe('none')
    await closeWithEscape()
  },
}

export const DetachedTrigger: Story = {
  render: () => <DetachedTriggerDialog defaultOpen={false} />,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: trigger })
    await expect(button.closest('[data-slot="dialog-popup"]')).toBeNull()
    await userEvent.click(button)
    await waitFor(() =>
      expect(screen.getByRole('dialog', { name: title })).toBeVisible(),
    )
    await expect(button).toHaveAttribute('data-popup-open')
    await closeWithEscape()
  },
}

export const Nested: Story = {
  render: () => <NestedDialog defaultOpen={false} />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open parent dialog' }),
    )
    const parent = await screen.findByRole('dialog', { name: 'Parent dialog' })
    await waitFor(() => expect(parent).toBeVisible())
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
    await waitFor(() => expect(parent).toBeVisible())
    await waitFor(() =>
      expect(parent).not.toHaveAttribute('data-nested-dialog-open'),
    )
    await closeWithEscape()
  },
}

export const FocusStaysInside: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const { dialog } = await openFrom(canvasElement)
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
    await closeWithEscape()
  },
}

export const ClosesOnOutsidePress: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    await openFrom(canvasElement)
    const viewport = document.querySelector(
      '[data-slot="dialog-viewport"]',
    ) as HTMLElement
    await userEvent.click(viewport)
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'outside-press' }),
    )
  },
}

export const EscapeRestoresFocus: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const { button } = await openFrom(canvasElement)
    await closeWithEscape()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
    await waitFor(() => expect(button).toHaveFocus())
  },
}

export const CloseButtonRestoresFocus: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const { button, dialog } = await openFrom(canvasElement)
    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'close-press' }),
    )
    await waitFor(() => expect(button).toHaveFocus())
  },
}

export const ActionKeepsOpen: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      defaultOpen={false}
      onAction={onAction}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const { dialog } = await openFrom(canvasElement)
    await expect(args.onOpenChange).toHaveBeenCalledTimes(1)
    await userEvent.click(
      within(dialog).getByRole('button', { name: actionLabel }),
    )
    await expect(onAction).toHaveBeenCalledOnce()
    await expect(dialog).toBeVisible()
    await expect(args.onOpenChange).toHaveBeenCalledTimes(1)
    await closeWithEscape()
  },
}

export const CancelCloses: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const { dialog } = await openFrom(canvasElement)
    await userEvent.click(
      within(dialog).getByRole('button', { name: cancelLabel }),
    )
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'close-press' }),
    )
  },
}

export const BottomStickOnMobile: Story = {
  globals: mobile,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const { dialog } = await openFrom(canvasElement)
    const popup = popupOf(dialog)
    await waitFor(() =>
      expect(popup.getBoundingClientRect().bottom).toBeCloseTo(
        window.innerHeight,
        0,
      ),
    )
    const box = popup.getBoundingClientRect()
    await expect(box.left).toBe(0)
    await expect(box.width).toBeCloseTo(document.documentElement.clientWidth, 0)
    await closeWithEscape()
  },
}

export const FloatsWithoutBottomStick: Story = {
  globals: mobile,
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      bottomStickOnMobile={false}
      defaultOpen={false}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ canvasElement }) => {
    const { dialog } = await openFrom(canvasElement)
    const popup = popupOf(dialog)
    await waitFor(() =>
      expect(popup.getBoundingClientRect().left).toBeGreaterThan(0),
    )
    const box = popup.getBoundingClientRect()
    await expect(box.bottom).toBeLessThan(window.innerHeight)
    await expect(box.right).toBeLessThan(document.documentElement.clientWidth)
    await closeWithEscape()
  },
}
