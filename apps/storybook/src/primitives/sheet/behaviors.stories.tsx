import { Sheet } from '@tc96/primitives/sheet'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSheet,
  DetachedTriggerSheet,
  desktopViewport,
  longTitle,
  mobileViewport,
  ScrollingPanelSheet,
  type SheetStoryArgs,
  sheetArgs,
} from './sheet-fixtures.tsx'

const { actionLabel, body, cancelLabel, description, title, trigger } =
  sheetArgs

const meta = preview.type<{ args: SheetStoryArgs }>().meta({
  title: 'Primitives/Sheet/Behaviors',
  component: Sheet,
  tags: ['!autodocs'],
  args: { ...sheetArgs, onAction: fn(), onOpenChange: fn() },
  render: (args) => <ComposedSheet {...args} />,
})

const pageWidth = () => document.documentElement.clientWidth

const closed = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

const closeSheet = async (user: {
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

export const OpensFromTrigger = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(button)
    const sheet = await screen.findByRole('dialog')
    await waitFor(() => expect(sheet).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await expect(button).toHaveAttribute('data-popup-open')
    await closeSheet(userEvent)
  },
})

export const TakesItsNameFromTheTitle = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    await expect(
      await screen.findByRole('dialog', { name: title }),
    ).toBeVisible()
    await closeSheet(userEvent)
  },
})

export const TakesItsDescriptionFromTheDescription = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    const sheet = await screen.findByRole('dialog')
    await expect(sheet).toHaveAccessibleDescription(description)
    await closeSheet(userEvent)
  },
})

export const FocusMovesInsideOnOpen = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    const sheet = await screen.findByRole('dialog')
    const cancel = within(sheet).getByRole('button', { name: cancelLabel })
    await waitFor(() => expect(cancel).toHaveFocus())
    await expect(cancel).toHaveFocus()
    await closeSheet(userEvent)
  },
})

export const FocusStaysInside = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    const sheet = await screen.findByRole('dialog')
    const cancel = within(sheet).getByRole('button', { name: cancelLabel })
    const action = within(sheet).getByRole('button', { name: actionLabel })
    const close = within(sheet).getByRole('button', { name: 'Close' })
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
    await closeSheet(userEvent)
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
    const sheet = await screen.findByRole('dialog')
    await waitFor(() =>
      expect(
        within(sheet).getByRole('button', { name: cancelLabel }),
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
    const sheet = await screen.findByRole('dialog')
    await userEvent.click(within(sheet).getByRole('button', { name: 'Close' }))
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
    const sheet = await screen.findByRole('dialog')
    await userEvent.click(
      within(sheet).getByRole('button', { name: cancelLabel }),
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
    const sheet = await screen.findByRole('dialog')
    await userEvent.click(
      within(sheet).getByRole('button', { name: actionLabel }),
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await expect(sheet).toBeVisible()
    await closeSheet(userEvent)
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
    const sheet = await screen.findByRole('dialog')
    await userEvent.click(within(sheet).getByRole('button', { name: 'Close' }))
    await closed()
    await waitFor(() => expect(button).toHaveFocus())
  },
})

export const LeavesOutCloseButtonWhenTurnedOff = meta.story({
  args: { defaultOpen: true, showCloseButton: false },
  play: async ({ userEvent }) => {
    const sheet = await screen.findByRole('dialog')
    await expect(
      within(sheet).getByRole('button', { name: cancelLabel }),
    ).toBeVisible()
    await expect(
      within(sheet).queryByRole('button', { name: 'Close' }),
    ).toBeNull()
    await closeSheet(userEvent)
  },
})

export const LongTitleClearsCloseButton = meta.story({
  args: { defaultOpen: true, title: longTitle },
  play: async ({ userEvent }) => {
    const sheet = await screen.findByRole('dialog')
    await settledBox(sheet)
    const lines = new Range()
    lines.selectNodeContents(
      within(sheet).getByRole('heading', { name: longTitle }),
    )
    const textEnd = Math.max(
      ...[...lines.getClientRects()].map((line) => line.right),
    )
    const close = within(sheet).getByRole('button', { name: 'Close' })
    await expect(textEnd).toBeLessThanOrEqual(
      close.getBoundingClientRect().left,
    )
    await closeSheet(userEvent)
  },
})

export const SpansHeightOnTheRight = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.right).toBeCloseTo(pageWidth(), 0)
    await expect(box.width).toBeCloseTo(448, 0)
    await expect(box.top).toBeCloseTo(0, 0)
    await expect(box.bottom).toBeCloseTo(window.innerHeight, 0)
    await closeSheet(userEvent)
  },
})

export const SpansHeightOnTheLeft = meta.story({
  args: { defaultOpen: true, side: 'left' },
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.left).toBeCloseTo(0, 0)
    await expect(box.width).toBeCloseTo(448, 0)
    await expect(box.top).toBeCloseTo(0, 0)
    await expect(box.bottom).toBeCloseTo(window.innerHeight, 0)
    await closeSheet(userEvent)
  },
})

export const SpansWidthOnTop = meta.story({
  args: { defaultOpen: true, side: 'top' },
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.top).toBeCloseTo(0, 0)
    await expect(box.bottom).toBeLessThan(window.innerHeight / 2)
    await expect(box.left).toBeCloseTo(0, 0)
    await expect(box.width).toBeCloseTo(pageWidth(), 0)
    await closeSheet(userEvent)
  },
})

export const SpansWidthOnBottom = meta.story({
  args: { defaultOpen: true, side: 'bottom' },
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.bottom).toBeCloseTo(window.innerHeight, 0)
    await expect(box.top).toBeGreaterThan(window.innerHeight / 2)
    await expect(box.left).toBeCloseTo(0, 0)
    await expect(box.width).toBeCloseTo(pageWidth(), 0)
    await closeSheet(userEvent)
  },
})

export const LeavesAStripOfPageOnMobile = meta.story({
  args: { defaultOpen: true },
  globals: mobileViewport,
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.right).toBeCloseTo(pageWidth(), 0)
    await expect(box.left).toBeCloseTo(48, 0)
    await closeSheet(userEvent)
  },
})

export const StopsShortOfTheBottomWhenTallOnTop = meta.story({
  args: { defaultOpen: true, side: 'top' },
  render: (args) => <ScrollingPanelSheet {...args} />,
  play: async ({ userEvent }) => {
    const sheet = await screen.findByRole('dialog')
    const box = await settledBox(sheet)
    const action = within(sheet).getByRole('button', { name: actionLabel })
    const last = within(sheet).getByText(/^Section 30 /)
    await expect(box.top).toBeCloseTo(0, 0)
    await expect(last.getBoundingClientRect().top).toBeGreaterThan(
      action.getBoundingClientRect().top,
    )
    await expect(action).toBeVisible()
    await expect(box.bottom).toBeCloseTo(window.innerHeight - 48, 0)
    await closeSheet(userEvent)
  },
})

export const KeepsTheFooterAtTheBottom = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    const cancel = screen.getByRole('button', { name: cancelLabel })
    const text = screen.getByText(body)
    await expect(
      cancel.getBoundingClientRect().top - text.getBoundingClientRect().bottom,
    ).toBeGreaterThan(window.innerHeight / 2)
    await expect(
      box.bottom - cancel.getBoundingClientRect().bottom,
    ).toBeLessThan(24)
    await closeSheet(userEvent)
  },
})

export const ScrollsOnlyThePanel = meta.story({
  args: { defaultOpen: true },
  render: (args) => <ScrollingPanelSheet {...args} />,
  play: async ({ userEvent }) => {
    const sheet = await screen.findByRole('dialog')
    const box = await settledBox(sheet)
    const action = within(sheet).getByRole('button', { name: actionLabel })
    const last = within(sheet).getByText(/^Section 30 /)
    const heading = within(sheet).getByRole('heading', { name: title })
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
    await closeSheet(userEvent)
  },
})

export const InsetFloatsClearOfTheEdges = meta.story({
  args: { defaultOpen: true, variant: 'inset' },
  globals: desktopViewport,
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.right).toBeCloseTo(pageWidth() - 16, 0)
    await expect(box.top).toBeCloseTo(16, 0)
    await expect(box.bottom).toBeCloseTo(window.innerHeight - 16, 0)
    await closeSheet(userEvent)
  },
})

export const InsetKeepsItsGapWhenTall = meta.story({
  args: { defaultOpen: true, side: 'top', variant: 'inset' },
  globals: desktopViewport,
  render: (args) => <ScrollingPanelSheet {...args} />,
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.top).toBeCloseTo(16, 0)
    await expect(box.bottom).toBeCloseTo(window.innerHeight - 16, 0)
    await closeSheet(userEvent)
  },
})

export const InsetStaysFlushOnMobile = meta.story({
  args: { defaultOpen: true, variant: 'inset' },
  globals: mobileViewport,
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.right).toBeCloseTo(pageWidth(), 0)
    await expect(box.top).toBeCloseTo(0, 0)
    await expect(box.bottom).toBeCloseTo(window.innerHeight, 0)
    await closeSheet(userEvent)
  },
})

export const DetachedTriggerOpensIt = meta.story({
  render: (args) => <DetachedTriggerSheet {...args} />,
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(button)
    await screen.findByRole('dialog', { name: title })
    await expect(button).toHaveAttribute('data-popup-open')
    await closeSheet(userEvent)
    await waitFor(() => expect(button).toHaveFocus())
  },
})
