import { Drawer } from '@tc96/primitives/drawer'
import {
  expect,
  fireEvent,
  fn,
  isInaccessible,
  screen,
  waitFor,
  within,
} from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedDrawer,
  type DrawerStoryArgs,
  drawerArgs,
  desktopViewport,
  DetachedTriggerDrawer,
  MenuDrawer,
  menuLabel,
  menuMoveTitle,
  mobileViewport,
  NestedDrawer,
  nestedTitle,
  nestedTrigger,
  ScrollingPanelDrawer,
  SwipeAreaDrawer,
} from './drawer-fixtures.tsx'

const { actionLabel, body, cancelLabel, description, title, trigger } =
  drawerArgs

const meta = preview.type<{ args: DrawerStoryArgs }>().meta({
  title: 'Primitives/Drawer/Behaviors',
  component: Drawer,
  tags: ['!autodocs'],
  args: { ...drawerArgs, onAction: fn(), onOpenChange: fn() },
  render: (args) => <ComposedDrawer {...args} />,
})

type User = {
  keyboard: (text: string) => Promise<unknown>
  pointer: (input: object[]) => Promise<unknown>
}

const pageWidth = () => document.documentElement.clientWidth

const closed = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

const closeDrawers = async (user: Pick<User, 'keyboard'>) => {
  let [top] = screen.queryAllByRole('dialog').slice(-1)
  while (top) {
    await user.keyboard('{Escape}')
    await waitFor(() => expect(top).not.toBeInTheDocument())
    ;[top] = screen.queryAllByRole('dialog').slice(-1)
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

const drag = async (
  user: Pick<User, 'pointer'>,
  element: Element,
  { x = 0, y = 0 },
) => {
  const box = element.getBoundingClientRect()
  const start = { x: box.left + box.width / 2, y: box.top + box.height / 2 }
  await user.pointer([
    {
      coords: { clientX: start.x, clientY: start.y },
      keys: '[MouseLeft>]',
      target: element,
    },
    ...[0.25, 0.5, 0.75, 1].map((step) => ({
      coords: { clientX: start.x + x * step, clientY: start.y + y * step },
    })),
    { keys: '[/MouseLeft]' },
  ])
}

export const OpensFromTrigger = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(button)
    const drawer = await screen.findByRole('dialog')
    await waitFor(() => expect(drawer).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await expect(button).toHaveAttribute('data-popup-open')
    await closeDrawers(userEvent)
  },
})

export const TakesItsNameFromTheTitle = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    await expect(
      await screen.findByRole('dialog', { name: title }),
    ).toBeVisible()
    await closeDrawers(userEvent)
  },
})

export const TakesItsDescriptionFromTheDescription = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    const drawer = await screen.findByRole('dialog')
    await expect(drawer).toHaveAccessibleDescription(description)
    await closeDrawers(userEvent)
  },
})

export const FocusMovesToThePopupOnOpen = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    const drawer = await screen.findByRole('dialog')
    await waitFor(() => expect(drawer).toHaveFocus())
    await expect(drawer).toHaveFocus()
    await closeDrawers(userEvent)
  },
})

export const FocusStaysInside = meta.story({
  args: { showCloseButton: true },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    const drawer = await screen.findByRole('dialog')
    const cancel = within(drawer).getByRole('button', { name: cancelLabel })
    const action = within(drawer).getByRole('button', { name: actionLabel })
    const close = within(drawer).getByRole('button', { name: 'Close' })
    await waitFor(() => expect(drawer).toHaveFocus())
    await userEvent.tab()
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
    await closeDrawers(userEvent)
  },
})

export const ClosesOnOutsidePress = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    await settledBox(await screen.findByRole('dialog'))
    const x = pageWidth() / 2
    await userEvent.pointer({
      coords: { clientX: x, clientY: 40 },
      keys: '[MouseLeft]',
      target: document.elementFromPoint(x, 40) as Element,
    })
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
    const drawer = await screen.findByRole('dialog')
    await waitFor(() => expect(drawer).toHaveFocus())
    await userEvent.keyboard('{Escape}')
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
  },
})

export const ClosesFromCloseButton = meta.story({
  args: { defaultOpen: true, showCloseButton: true },
  play: async ({ args, userEvent }) => {
    const drawer = await screen.findByRole('dialog')
    await userEvent.click(within(drawer).getByRole('button', { name: 'Close' }))
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'close-press' }),
    )
  },
})

export const TakesTheCloseButtonNameItIsGiven = meta.story({
  args: {
    closeProps: { 'aria-label': 'Fechar' },
    defaultOpen: true,
    showCloseButton: true,
  },
  play: async ({ userEvent }) => {
    const drawer = await screen.findByRole('dialog')
    await expect(
      within(drawer).queryByRole('button', { name: 'Close' }),
    ).toBeNull()
    await userEvent.click(
      within(drawer).getByRole('button', { name: 'Fechar' }),
    )
    await closed()
  },
})

export const CancelCloses = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    const drawer = await screen.findByRole('dialog')
    await userEvent.click(
      within(drawer).getByRole('button', { name: cancelLabel }),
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
    const drawer = await screen.findByRole('dialog')
    await userEvent.click(
      within(drawer).getByRole('button', { name: actionLabel }),
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await expect(drawer).toBeVisible()
    await closeDrawers(userEvent)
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
  args: { showCloseButton: true },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.click(button)
    const drawer = await screen.findByRole('dialog')
    await userEvent.click(within(drawer).getByRole('button', { name: 'Close' }))
    await closed()
    await waitFor(() => expect(button).toHaveFocus())
  },
})

export const LeavesOutTheCloseButtonByDefault = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    const drawer = await screen.findByRole('dialog')
    await expect(
      within(drawer).getByRole('button', { name: cancelLabel }),
    ).toBeVisible()
    await expect(
      within(drawer).queryByRole('button', { name: 'Close' }),
    ).toBeNull()
    await closeDrawers(userEvent)
  },
})

export const ClosesOnSwipeDown = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    const drawer = await screen.findByRole('dialog')
    await settledBox(drawer)
    await drag(
      userEvent,
      within(drawer).getByRole('heading', { name: title }),
      {
        y: 300,
      },
    )
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'swipe' }),
    )
  },
})

export const StaysOpenWhenThePanelIsDragged = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    const drawer = await screen.findByRole('dialog')
    await settledBox(drawer)
    await drag(userEvent, within(drawer).getByText(body), { y: 300 })
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await expect(drawer).toBeVisible()
    await closeDrawers(userEvent)
  },
})

export const ClosesOnSwipeFromThePanelWhenSelectionIsOff = meta.story({
  args: { defaultOpen: true, panelSelection: false },
  play: async ({ args, userEvent }) => {
    const drawer = await screen.findByRole('dialog')
    await settledBox(drawer)
    await drag(userEvent, within(drawer).getByText(body), { y: 300 })
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'swipe' }),
    )
  },
})

export const ClosesOnSwipeTowardItsEdge = meta.story({
  args: { defaultOpen: true, position: 'right' },
  play: async ({ args, userEvent }) => {
    const drawer = await screen.findByRole('dialog')
    await settledBox(drawer)
    await drag(
      userEvent,
      within(drawer).getByRole('heading', { name: title }),
      {
        x: 300,
      },
    )
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'swipe' }),
    )
  },
})

export const OpensOnSwipeFromTheEdge = meta.story({
  render: (args) => <SwipeAreaDrawer {...args} />,
  play: async ({ userEvent }) => {
    await expect(screen.queryByRole('dialog')).toBeNull()
    const x = pageWidth() / 2
    const area = document.elementFromPoint(x, window.innerHeight - 8) as Element
    await drag(userEvent, area, { y: -300 })
    await expect(
      await screen.findByRole('dialog', { name: title }),
    ).toBeVisible()
    await closeDrawers(userEvent)
  },
})

export const SpansWidthAtTheBottom = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.bottom).toBeCloseTo(window.innerHeight, 0)
    await expect(box.top).toBeGreaterThan(window.innerHeight / 2)
    await expect(box.left).toBeCloseTo(0, 0)
    await expect(box.width).toBeCloseTo(pageWidth(), 0)
    await closeDrawers(userEvent)
  },
})

export const SpansWidthOnTop = meta.story({
  args: { defaultOpen: true, position: 'top' },
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.top).toBeCloseTo(0, 0)
    await expect(box.bottom).toBeLessThan(window.innerHeight / 2)
    await expect(box.left).toBeCloseTo(0, 0)
    await expect(box.width).toBeCloseTo(pageWidth(), 0)
    await closeDrawers(userEvent)
  },
})

export const SpansHeightOnTheRight = meta.story({
  args: { defaultOpen: true, position: 'right' },
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.right).toBeCloseTo(pageWidth(), 0)
    await expect(box.width).toBeCloseTo(448, 0)
    await expect(box.top).toBeCloseTo(0, 0)
    await expect(box.bottom).toBeCloseTo(window.innerHeight, 0)
    await closeDrawers(userEvent)
  },
})

export const SpansHeightOnTheLeft = meta.story({
  args: { defaultOpen: true, position: 'left' },
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.left).toBeCloseTo(0, 0)
    await expect(box.width).toBeCloseTo(448, 0)
    await expect(box.top).toBeCloseTo(0, 0)
    await expect(box.bottom).toBeCloseTo(window.innerHeight, 0)
    await closeDrawers(userEvent)
  },
})

export const LeavesAStripOfPageOnMobile = meta.story({
  args: { defaultOpen: true, position: 'right' },
  globals: mobileViewport,
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.right).toBeCloseTo(pageWidth(), 0)
    await expect(box.left).toBeCloseTo(48, 0)
    await closeDrawers(userEvent)
  },
})

export const InsetFloatsClearOfTheEdges = meta.story({
  args: { defaultOpen: true, variant: 'inset' },
  globals: desktopViewport,
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.left).toBeCloseTo(16, 0)
    await expect(box.right).toBeCloseTo(pageWidth() - 16, 0)
    await expect(box.bottom).toBeCloseTo(window.innerHeight - 16, 0)
    await closeDrawers(userEvent)
  },
})

export const InsetStaysFlushOnMobile = meta.story({
  args: { defaultOpen: true, variant: 'inset' },
  globals: mobileViewport,
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.left).toBeCloseTo(0, 0)
    await expect(box.width).toBeCloseTo(pageWidth(), 0)
    await expect(box.bottom).toBeCloseTo(window.innerHeight, 0)
    await closeDrawers(userEvent)
  },
})

export const HidesTheDragBarFromAssistiveTechnology = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    const drawer = await screen.findByRole('dialog')
    const bar = drawer.querySelector('[data-slot="drawer-bar"]') as HTMLElement
    await expect(bar).toBeVisible()
    await expect(isInaccessible(bar)).toBe(true)
    await closeDrawers(userEvent)
  },
})

export const ScrollsOnlyThePanel = meta.story({
  args: { defaultOpen: true },
  render: (args) => <ScrollingPanelDrawer {...args} />,
  play: async ({ userEvent }) => {
    const drawer = await screen.findByRole('dialog')
    const box = await settledBox(drawer)
    const heading = within(drawer).getByRole('heading', { name: title })
    const action = within(drawer).getByRole('button', { name: actionLabel })
    const last = within(drawer).getByText(/^Section 30 /)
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
    await closeDrawers(userEvent)
  },
})

export const PanelGrowsWithItsContentWhenNotScrollable = meta.story({
  args: { defaultOpen: true, scrollable: false },
  render: (args) => <ScrollingPanelDrawer {...args} />,
  play: async ({ userEvent }) => {
    const drawer = await screen.findByRole('dialog')
    await settledBox(drawer)
    const action = within(drawer).getByRole('button', { name: actionLabel })
    const last = within(drawer).getByText(/^Section 30 /)
    await expect(last.getBoundingClientRect().bottom).toBeLessThan(
      action.getBoundingClientRect().top,
    )
    await closeDrawers(userEvent)
  },
})

export const RestsAtTheFirstSnapPoint = meta.story({
  args: { defaultOpen: true, footer: false, snapPoints: ['300px', 1] },
  render: (args) => <ScrollingPanelDrawer {...args} />,
  play: async ({ userEvent }) => {
    const box = await settledBox(await screen.findByRole('dialog'))
    await expect(box.height).toBeGreaterThan(300)
    await expect(box.top).toBeCloseTo(window.innerHeight - 300, 0)
    await closeDrawers(userEvent)
  },
})

export const DetachedTriggerOpensIt = meta.story({
  render: (args) => <DetachedTriggerDrawer {...args} />,
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(button)
    await screen.findByRole('dialog', { name: title })
    await expect(button).toHaveAttribute('data-popup-open')
    await closeDrawers(userEvent)
    await waitFor(() => expect(button).toHaveFocus())
  },
})

export const EscapeClosesOnlyTheNestedDrawer = meta.story({
  args: { defaultOpen: true },
  render: (args) => <NestedDrawer {...args} />,
  play: async ({ userEvent }) => {
    const parent = await screen.findByRole('dialog', { name: title })
    await userEvent.click(
      within(parent).getByRole('button', { name: nestedTrigger }),
    )
    const nested = await screen.findByRole('dialog', { name: nestedTitle })
    await waitFor(() => expect(nested).toBeVisible())
    await waitFor(() =>
      expect(parent).toHaveAttribute('data-nested-drawer-open'),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: nestedTitle })).toBeNull(),
    )
    await waitFor(() =>
      expect(parent).not.toHaveAttribute('data-nested-drawer-open'),
    )
    await expect(parent).toBeVisible()
    await closeDrawers(userEvent)
  },
})

export const MenuItemLeavesItOpen = meta.story({
  args: { defaultOpen: true, onSelect: fn() },
  render: (args) => <MenuDrawer {...args} />,
  play: async ({ args, userEvent }) => {
    const drawer = await screen.findByRole('dialog', { name: menuLabel })
    await userEvent.click(
      within(drawer).getByRole('button', { name: 'Rename' }),
    )
    await expect(args.onSelect).toHaveBeenLastCalledWith('Rename')
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await expect(drawer).toBeVisible()
    await closeDrawers(userEvent)
  },
})

export const MenuItemInACloseClosesIt = meta.story({
  args: { defaultOpen: true, onSelect: fn() },
  render: (args) => <MenuDrawer {...args} />,
  play: async ({ args, userEvent }) => {
    const drawer = await screen.findByRole('dialog', { name: menuLabel })
    await userEvent.click(
      within(drawer).getByRole('button', { name: 'Duplicate' }),
    )
    await expect(args.onSelect).toHaveBeenLastCalledWith('Duplicate')
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'close-press' }),
    )
  },
})

export const MenuCheckboxItemTogglesWithoutClosing = meta.story({
  args: { defaultOpen: true },
  render: (args) => <MenuDrawer {...args} />,
  play: async ({ args, userEvent }) => {
    const drawer = await screen.findByRole('dialog', { name: menuLabel })
    const item = within(drawer).getByRole('checkbox', { name: 'Show details' })
    await expect(item).toBeChecked()
    await userEvent.click(item)
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await expect(item).not.toBeChecked()
    await closeDrawers(userEvent)
  },
})

export const MenuRadioItemsKeepOneChoice = meta.story({
  args: { defaultOpen: true },
  render: (args) => <MenuDrawer {...args} />,
  play: async ({ args, userEvent }) => {
    const drawer = await screen.findByRole('dialog', { name: menuLabel })
    const name = within(drawer).getByRole('radio', { name: 'Name' })
    const date = within(drawer).getByRole('radio', { name: 'Date' })
    await expect(name).toBeChecked()
    await userEvent.click(date)
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await expect(date).toBeChecked()
    await expect(name).not.toBeChecked()
    await closeDrawers(userEvent)
  },
})

export const MenuTriggerOpensANestedDrawer = meta.story({
  args: { defaultOpen: true },
  render: (args) => <MenuDrawer {...args} />,
  play: async ({ userEvent }) => {
    const drawer = await screen.findByRole('dialog', { name: menuLabel })
    await userEvent.click(
      within(drawer).getByRole('button', { name: menuMoveTitle }),
    )
    const nested = await screen.findByRole('dialog', { name: menuMoveTitle })
    await waitFor(() => expect(nested).toBeVisible())
    await expect(
      within(nested).getByRole('button', { name: 'Archive' }),
    ).toBeVisible()
    await closeDrawers(userEvent)
  },
})

export const DisabledMenuItemIsSkippedByTab = meta.story({
  args: { defaultOpen: true, disabledRow: 'item' },
  render: (args) => <MenuDrawer {...args} />,
  play: async ({ userEvent }) => {
    const drawer = await screen.findByRole('dialog', { name: menuLabel })
    await waitFor(() => expect(drawer).toHaveFocus())
    await userEvent.tab()
    await userEvent.tab()
    await expect(
      within(drawer).getByRole('button', { name: 'Duplicate' }),
    ).toHaveFocus()
    await userEvent.tab()
    await expect(
      within(drawer).getByRole('button', { name: 'Delete' }),
    ).toHaveFocus()
    await closeDrawers(userEvent)
  },
})

export const DisabledMenuCheckboxItemIgnoresClicks = meta.story({
  args: { defaultOpen: true, disabledRow: 'checkbox' },
  render: (args) => <MenuDrawer {...args} />,
  play: async ({ userEvent }) => {
    const drawer = await screen.findByRole('dialog', { name: menuLabel })
    const item = within(drawer).getByRole('checkbox', { name: 'Show details' })
    await expect(item).toHaveAttribute('aria-disabled', 'true')
    await fireEvent.click(item)
    await expect(item).toBeChecked()
    await closeDrawers(userEvent)
  },
})

export const DisabledMenuRadioItemIgnoresClicks = meta.story({
  args: { defaultOpen: true, disabledRow: 'radio' },
  render: (args) => <MenuDrawer {...args} />,
  play: async ({ userEvent }) => {
    const drawer = await screen.findByRole('dialog', { name: menuLabel })
    const item = within(drawer).getByRole('radio', { name: 'Date' })
    await expect(item).toHaveAttribute('aria-disabled', 'true')
    await fireEvent.click(item)
    await expect(item).not.toBeChecked()
    await closeDrawers(userEvent)
  },
})
