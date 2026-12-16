import type { Meta, StoryObj } from '@storybook/react-vite'
import { Dialog } from '@tc96/primitives/dialog'
import {
  expect,
  fn,
  isInaccessible,
  screen,
  waitFor,
  within,
} from 'storybook/test'
import {
  ComposedDialog,
  DetachedTriggerDialog,
  dialogArgs,
  dialogControlArgs,
  FieldInPanelDialog,
  fieldLabel,
  mobile,
  NestedDialog,
  renderDialog,
  ScrollingPanelDialog,
} from './dialog-fixtures.tsx'

const { actionLabel, cancelLabel, description, title, trigger } =
  dialogControlArgs

const onAction = fn()

const meta = {
  args: dialogArgs,
  beforeEach: () => {
    onAction.mockClear()
  },
  component: Dialog,
  render: renderDialog,
  tags: ['!autodocs'],
  title: 'Primitives/Dialog/Behaviors',
} satisfies Meta<typeof Dialog>

export default meta

type Story = StoryObj<typeof meta>

type Context = Parameters<NonNullable<Story['play']>>[0]

const popupOf = (dialog: HTMLElement) =>
  dialog.closest('[data-slot="dialog-popup"]') as HTMLElement

const closed = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

const closeWithEscape = async (
  { userEvent }: Context,
  onOpenChange?: Context['args']['onOpenChange'],
) => {
  await userEvent.keyboard('{Escape}')
  await closed()
  if (onOpenChange)
    await expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
}

const openFrom = async ({ canvas, userEvent }: Context) => {
  const button = canvas.getByRole('button', { name: trigger })
  await userEvent.click(button)
  const dialog = await screen.findByRole('dialog')
  await waitFor(() => expect(dialog).toBeVisible())
  return { button, dialog }
}

const tabToTrigger = async ({ canvas, userEvent }: Context) => {
  const button = canvas.getByRole('button', { name: trigger })
  await userEvent.tab()
  await expect(button).toHaveFocus()
  return button
}

export const OpensFromTrigger: Story = {
  play: async (context) => {
    await expect(screen.queryByRole('dialog')).toBeNull()
    const { button } = await openFrom(context)
    await expect(context.args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await expect(button).toHaveAttribute('data-popup-open')
    await closeWithEscape(context, context.args.onOpenChange)
  },
}

export const NamesItselfFromTitleAndDescription: Story = {
  play: async (context) => {
    const { dialog } = await openFrom(context)
    await expect(dialog).toHaveAccessibleName(title)
    await expect(dialog).toHaveAccessibleDescription(description)
    await closeWithEscape(context, context.args.onOpenChange)
  },
}

export const OmitsCloseButtonWhenHidden: Story = {
  render: ({ defaultOpen, onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      showCloseButton={false}
    />
  ),
  play: async (context) => {
    const { dialog } = await openFrom(context)
    await expect(
      within(dialog).queryByRole('button', { name: 'Close' }),
    ).toBeNull()
    await expect(
      within(dialog).getByRole('button', { name: cancelLabel }),
    ).toBeVisible()
    await closeWithEscape(context, context.args.onOpenChange)
  },
}

export const KeepsHeaderAndFooterInViewWhenPanelScrolls: Story = {
  render: ({ defaultOpen }) => (
    <ScrollingPanelDialog defaultOpen={defaultOpen} />
  ),
  play: async (context) => {
    const { dialog } = await openFrom(context)
    const viewport = dialog.querySelector(
      '[data-slot="scroll-area-viewport"]',
    ) as HTMLElement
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
    await closeWithEscape(context)
  },
}

export const ScrollingPanelFadesItsEdges: Story = {
  render: ({ defaultOpen }) => (
    <ScrollingPanelDialog defaultOpen={defaultOpen} />
  ),
  play: async (context) => {
    const { dialog } = await openFrom(context)
    const viewport = dialog.querySelector(
      '[data-slot="scroll-area-viewport"]',
    ) as HTMLElement
    await waitFor(() =>
      expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight),
    )
    await waitFor(() =>
      expect(getComputedStyle(viewport).maskImage).toContain('gradient'),
    )
    await closeWithEscape(context)
  },
}

export const ScrollFadeOffRemovesTheFade: Story = {
  render: ({ defaultOpen }) => (
    <ScrollingPanelDialog defaultOpen={defaultOpen} scrollFade={false} />
  ),
  play: async (context) => {
    const { dialog } = await openFrom(context)
    const viewport = dialog.querySelector(
      '[data-slot="scroll-area-viewport"]',
    ) as HTMLElement
    await waitFor(() =>
      expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight),
    )
    await expect(getComputedStyle(viewport).maskImage).toBe('none')
    await closeWithEscape(context)
  },
}

export const OpensFromDetachedTrigger: Story = {
  render: ({ defaultOpen }) => (
    <DetachedTriggerDialog defaultOpen={defaultOpen} />
  ),
  play: async (context) => {
    const button = context.canvas.getByRole('button', { name: trigger })
    await expect(button.closest('[data-slot="dialog-popup"]')).toBeNull()
    await context.userEvent.click(button)
    await waitFor(() =>
      expect(screen.getByRole('dialog', { name: title })).toBeVisible(),
    )
    await expect(button).toHaveAttribute('data-popup-open')
    await closeWithEscape(context)
  },
}

export const EscapeClosesOnlyTheNestedDialog: Story = {
  render: ({ defaultOpen }) => <NestedDialog defaultOpen={defaultOpen} />,
  play: async (context) => {
    const { canvas, userEvent } = context
    await userEvent.click(
      canvas.getByRole('button', { name: 'Open parent dialog' }),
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
    await closeWithEscape(context)
  },
}

export const FocusStaysInside: Story = {
  tags: ['!dev'],
  play: async (context) => {
    const { userEvent } = context
    const { dialog } = await openFrom(context)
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
    await closeWithEscape(context, context.args.onOpenChange)
  },
}

export const ClosesOnOutsidePress: Story = {
  tags: ['!dev'],
  play: async (context) => {
    await openFrom(context)
    const viewport = document.querySelector(
      '[data-slot="dialog-viewport"]',
    ) as HTMLElement
    await context.userEvent.click(viewport)
    await closed()
    await expect(context.args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'outside-press' }),
    )
  },
}

export const EscapeRestoresFocus: Story = {
  tags: ['!dev'],
  play: async (context) => {
    const { button } = await openFrom(context)
    await closeWithEscape(context, context.args.onOpenChange)
    await waitFor(() => expect(button).toHaveFocus())
  },
}

export const CloseButtonRestoresFocus: Story = {
  tags: ['!dev'],
  play: async (context) => {
    const { button, dialog } = await openFrom(context)
    await context.userEvent.click(
      within(dialog).getByRole('button', { name: 'Close' }),
    )
    await closed()
    await expect(context.args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'close-press' }),
    )
    await waitFor(() => expect(button).toHaveFocus())
  },
}

export const ActionKeepsOpen: Story = {
  tags: ['!dev'],
  render: ({ defaultOpen, onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      defaultOpen={defaultOpen}
      onAction={onAction}
      onOpenChange={onOpenChange}
    />
  ),
  play: async (context) => {
    const { dialog } = await openFrom(context)
    await expect(context.args.onOpenChange).toHaveBeenCalledTimes(1)
    await context.userEvent.click(
      within(dialog).getByRole('button', { name: actionLabel }),
    )
    await expect(onAction).toHaveBeenCalledOnce()
    await expect(dialog).toBeVisible()
    await expect(context.args.onOpenChange).toHaveBeenCalledTimes(1)
    await closeWithEscape(context)
  },
}

export const CancelCloses: Story = {
  tags: ['!dev'],
  play: async (context) => {
    const { dialog } = await openFrom(context)
    await context.userEvent.click(
      within(dialog).getByRole('button', { name: cancelLabel }),
    )
    await closed()
    await expect(context.args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'close-press' }),
    )
  },
}

export const OpensOnEnter: Story = {
  play: async (context) => {
    await expect(screen.queryByRole('dialog')).toBeNull()
    await tabToTrigger(context)
    await context.userEvent.keyboard('{Enter}')
    const dialog = await screen.findByRole('dialog')
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(context.args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await closeWithEscape(context)
  },
}

export const OpensOnSpace: Story = {
  play: async (context) => {
    await expect(screen.queryByRole('dialog')).toBeNull()
    await tabToTrigger(context)
    await context.userEvent.keyboard(' ')
    const dialog = await screen.findByRole('dialog')
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(context.args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await closeWithEscape(context)
  },
}

export const FocusLandsOnFirstFieldOnOpen: Story = {
  render: ({ defaultOpen, onOpenChange }) => (
    <FieldInPanelDialog defaultOpen={defaultOpen} onOpenChange={onOpenChange} />
  ),
  play: async (context) => {
    const { dialog } = await openFrom(context)
    const field = within(dialog).getByRole('textbox', { name: fieldLabel })
    await waitFor(() => expect(field).toHaveFocus())
    await closeWithEscape(context, context.args.onOpenChange)
  },
}

export const EscapeClosesFromInsideField: Story = {
  render: ({ defaultOpen, onOpenChange }) => (
    <FieldInPanelDialog defaultOpen={defaultOpen} onOpenChange={onOpenChange} />
  ),
  play: async (context) => {
    const { button, dialog } = await openFrom(context)
    const field = within(dialog).getByRole('textbox', { name: fieldLabel })
    await waitFor(() => expect(field).toHaveFocus())
    await context.userEvent.type(field, 'Atlas')
    await expect(field).toHaveValue('Atlas')
    await closeWithEscape(context, context.args.onOpenChange)
    await waitFor(() => expect(button).toHaveFocus())
  },
}

export const IgnoresOutsidePressWhenPointerDismissalIsDisabled: Story = {
  render: ({ defaultOpen, onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      rootProps={{ disablePointerDismissal: true }}
    />
  ),
  play: async (context) => {
    const { dialog } = await openFrom(context)
    const viewport = document.querySelector(
      '[data-slot="dialog-viewport"]',
    ) as HTMLElement
    await context.userEvent.click(viewport)
    await expect(context.args.onOpenChange).toHaveBeenCalledTimes(1)
    await expect(dialog).toBeVisible()
    await closeWithEscape(context, context.args.onOpenChange)
  },
}

export const MakesPageBehindInaccessible: Story = {
  play: async (context) => {
    const { button } = await openFrom(context)
    await waitFor(() => expect(isInaccessible(button)).toBe(true))
    await closeWithEscape(context, context.args.onOpenChange)
    await waitFor(() => expect(isInaccessible(button)).toBe(false))
  },
}

export const NonModalKeepsPageBehindAccessible: Story = {
  render: ({ defaultOpen, onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      rootProps={{ modal: false }}
    />
  ),
  play: async (context) => {
    const { button } = await openFrom(context)
    await expect(isInaccessible(button)).toBe(false)
    await closeWithEscape(context, context.args.onOpenChange)
  },
}

export const StaysDockedToBottomOnMobile: Story = {
  tags: ['!dev'],
  globals: mobile,
  play: async (context) => {
    const { dialog } = await openFrom(context)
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
    await closeWithEscape(context, context.args.onOpenChange)
  },
}

export const FloatsWithoutBottomStick: Story = {
  tags: ['!dev'],
  globals: mobile,
  render: ({ defaultOpen, onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      bottomStickOnMobile={false}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    />
  ),
  play: async (context) => {
    const { dialog } = await openFrom(context)
    const popup = popupOf(dialog)
    await waitFor(() =>
      expect(popup.getBoundingClientRect().left).toBeGreaterThan(0),
    )
    const box = popup.getBoundingClientRect()
    await expect(box.bottom).toBeLessThan(window.innerHeight)
    await expect(box.right).toBeLessThan(document.documentElement.clientWidth)
    await closeWithEscape(context, context.args.onOpenChange)
  },
}
