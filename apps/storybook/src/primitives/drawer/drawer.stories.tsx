import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Drawer,
  DrawerBackdrop,
  DrawerBar,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerMenu,
  DrawerMenuCheckboxItem,
  DrawerMenuGroup,
  DrawerMenuGroupLabel,
  DrawerMenuItem,
  DrawerMenuRadioGroup,
  DrawerMenuRadioItem,
  DrawerMenuSeparator,
  DrawerMenuTrigger,
  DrawerPanel,
  DrawerPopup,
  DrawerPortal,
  DrawerSwipeArea,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
} from '@tc96/ui/drawer'
import {
  expect,
  fn,
  isInaccessible,
  screen,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import {
  ComposedDrawer,
  DetachedTriggerDrawer,
  drawerControlArgs,
  MenuDrawer,
  menuLabel,
  menuMoveTitle,
  NestedDrawer,
  nestedTitle,
  nestedTrigger,
  ScrollingPanelDrawer,
  SnapPointsDrawer,
  SongActionsDrawer,
} from './drawer-layouts.tsx'

const { actionLabel, cancelLabel, description, title, trigger } =
  drawerControlArgs

const onAction = fn()
const onDownload = fn()
const onOpenChange = fn()
const onSelect = fn()

const desktop = { viewport: { isRotated: false, value: 'desktop' } }

const mobile = { viewport: { isRotated: false, value: 'mobile2' } }

const pageWidth = () => document.documentElement.clientWidth

const pageHeight = () => window.innerHeight

const popupOf = (drawer: HTMLElement) =>
  drawer.closest('[data-slot="drawer-popup"]') as HTMLElement

const openDrawer = async () => popupOf(await screen.findByRole('dialog'))

const closeDrawer = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
}

const centerOf = (element: Element) => {
  const box = element.getBoundingClientRect()
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
}

const dragDown = async (element: Element, distance: number) => {
  const { x, y } = centerOf(element)
  const steps = [0.25, 0.5, 0.75, 1]
  await userEvent.pointer([
    {
      coords: { clientX: x, clientY: y },
      keys: '[MouseLeft>]',
      target: element,
    },
    ...steps.map((step) => ({
      coords: { clientX: x, clientY: y + distance * step },
    })),
    { keys: '[/MouseLeft]' },
  ])
}

const meta = {
  args: { defaultOpen: false, onOpenChange },
  beforeEach: () => {
    onAction.mockClear()
    onDownload.mockClear()
    onOpenChange.mockClear()
    onSelect.mockClear()
  },
  component: Drawer,
  render: (args) => <ComposedDrawer {...drawerControlArgs} {...args} />,
  subcomponents: {
    DrawerBackdrop,
    DrawerBar,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerMenu,
    DrawerMenuCheckboxItem,
    DrawerMenuGroup,
    DrawerMenuGroupLabel,
    DrawerMenuItem,
    DrawerMenuRadioGroup,
    DrawerMenuRadioItem,
    DrawerMenuSeparator,
    DrawerMenuTrigger,
    DrawerPanel,
    DrawerPopup,
    DrawerPortal,
    DrawerSwipeArea,
    DrawerTitle,
    DrawerTrigger,
    DrawerViewport,
  },
  title: 'Primitives/Drawer',
} satisfies Meta<typeof Drawer>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Right: Story = {
  render: (args) => (
    <ComposedDrawer {...drawerControlArgs} {...args} position="right" />
  ),
}

export const Left: Story = {
  render: (args) => (
    <ComposedDrawer {...drawerControlArgs} {...args} position="left" />
  ),
}

export const Top: Story = {
  render: (args) => (
    <ComposedDrawer {...drawerControlArgs} {...args} position="top" />
  ),
}

export const Straight: Story = {
  render: (args) => (
    <ComposedDrawer {...drawerControlArgs} {...args} variant="straight" />
  ),
}

export const Inset: Story = {
  render: (args) => (
    <ComposedDrawer {...drawerControlArgs} {...args} variant="inset" />
  ),
}

export const BareFooter: Story = {
  render: (args) => (
    <ComposedDrawer {...drawerControlArgs} {...args} footerVariant="bare" />
  ),
}

export const WithoutBar: Story = {
  render: (args) => (
    <ComposedDrawer {...drawerControlArgs} {...args} showBar={false} />
  ),
}

export const WithCloseButton: Story = {
  render: (args) => (
    <ComposedDrawer {...drawerControlArgs} {...args} showCloseButton />
  ),
}

export const WithoutDescription: Story = {
  render: (args) => (
    <ComposedDrawer {...drawerControlArgs} {...args} description="" />
  ),
}

export const WithoutPanel: Story = {
  render: (args) => <ComposedDrawer {...drawerControlArgs} {...args} body="" />,
}

export const WithoutFooter: Story = {
  render: (args) => (
    <ComposedDrawer {...drawerControlArgs} {...args} footer={false} />
  ),
}

export const ScrollingPanel: Story = {
  render: () => <ScrollingPanelDrawer defaultOpen={false} />,
}

export const SnapPoints: Story = {
  render: () => <SnapPointsDrawer defaultOpen={false} />,
}

export const Menu: Story = {
  render: () => <MenuDrawer defaultOpen={false} />,
}

export const MenuRows: Story = {
  render: () => <SongActionsDrawer defaultOpen={false} />,
}

export const Nested: Story = {
  render: () => <NestedDrawer defaultOpen={false} />,
}

export const DetachedTrigger: Story = {
  render: () => <DetachedTriggerDrawer defaultOpen={false} />,
}

export const OpensFromTrigger: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedDrawer
      {...drawerControlArgs}
      defaultOpen={false}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: trigger })
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(button)
    const drawer = await screen.findByRole('dialog')
    await waitFor(() => expect(drawer).toBeVisible())
    await expect(onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await expect(button).toHaveAttribute('data-popup-open')
    await closeDrawer()
  },
}

export const NamedByTitle: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedDrawer {...drawerControlArgs} />,
  play: async () => {
    const drawer = await screen.findByRole('dialog', { name: title })
    await expect(drawer).toHaveAccessibleDescription(description)
    await closeDrawer()
  },
}

export const FocusMovesToPopup: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedDrawer {...drawerControlArgs} defaultOpen={false} />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: trigger }),
    )
    const drawer = await screen.findByRole('dialog')
    await waitFor(() => expect(popupOf(drawer)).toHaveFocus())
    await expect(
      within(drawer).getByRole('button', { name: cancelLabel }),
    ).not.toHaveFocus()
    await closeDrawer()
  },
}

export const FocusStaysInside: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedDrawer
      {...drawerControlArgs}
      defaultOpen={false}
      showCloseButton
    />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: trigger }),
    )
    const drawer = await screen.findByRole('dialog')
    const cancel = within(drawer).getByRole('button', { name: cancelLabel })
    const action = within(drawer).getByRole('button', { name: actionLabel })
    const close = within(drawer).getByRole('button', { name: 'Close' })
    await waitFor(() => expect(popupOf(drawer)).toHaveFocus())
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
    await closeDrawer()
  },
}

export const OutsidePress: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedDrawer {...drawerControlArgs} onOpenChange={onOpenChange} />
  ),
  play: async () => {
    await screen.findByRole('dialog')
    const viewport = document.querySelector(
      '[data-slot="drawer-viewport"]',
    ) as HTMLElement
    await userEvent.pointer({
      coords: { clientX: pageWidth() / 2, clientY: 40 },
      keys: '[MouseLeft]',
      target: viewport,
    })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'outside-press' }),
    )
  },
}

export const EscapeRestoresFocus: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedDrawer
      {...drawerControlArgs}
      defaultOpen={false}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: trigger })
    await userEvent.click(button)
    await screen.findByRole('dialog')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
    await waitFor(() => expect(button).toHaveFocus())
  },
}

export const CloseButtonIsOptIn: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedDrawer {...drawerControlArgs} />,
  play: async () => {
    const drawer = await screen.findByRole('dialog', { name: title })
    await expect(
      within(drawer).queryByRole('button', { name: 'Close' }),
    ).toBeNull()
    await closeDrawer()
  },
}

export const CloseRestoresFocus: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedDrawer
      {...drawerControlArgs}
      defaultOpen={false}
      onOpenChange={onOpenChange}
      showCloseButton
    />
  ),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: trigger })
    await userEvent.click(button)
    const drawer = await screen.findByRole('dialog')
    await userEvent.click(within(drawer).getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'close-press' }),
    )
    await waitFor(() => expect(button).toHaveFocus())
  },
}

export const ActionKeepsOpen: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedDrawer
      {...drawerControlArgs}
      onAction={onAction}
      onOpenChange={onOpenChange}
    />
  ),
  play: async () => {
    const drawer = await screen.findByRole('dialog')
    await userEvent.click(
      within(drawer).getByRole('button', { name: actionLabel }),
    )
    await expect(onAction).toHaveBeenCalledOnce()
    await expect(drawer).toBeVisible()
    await expect(onOpenChange).not.toHaveBeenCalled()
    await closeDrawer()
  },
}

export const CancelCloses: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedDrawer {...drawerControlArgs} onOpenChange={onOpenChange} />
  ),
  play: async () => {
    const drawer = await screen.findByRole('dialog')
    await userEvent.click(
      within(drawer).getByRole('button', { name: cancelLabel }),
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'close-press' }),
    )
  },
}

export const SwipeDownCloses: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedDrawer {...drawerControlArgs} onOpenChange={onOpenChange} />
  ),
  play: async () => {
    const drawer = await screen.findByRole('dialog', { name: title })
    await waitFor(() =>
      expect(popupOf(drawer).getBoundingClientRect().bottom).toBeCloseTo(
        pageHeight(),
        0,
      ),
    )
    await dragDown(within(drawer).getByRole('heading', { name: title }), 300)
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'swipe' }),
    )
  },
}

export const PanelDragStays: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedDrawer {...drawerControlArgs} onOpenChange={onOpenChange} />
  ),
  play: async () => {
    const drawer = await screen.findByRole('dialog', { name: title })
    await waitFor(() =>
      expect(popupOf(drawer).getBoundingClientRect().bottom).toBeCloseTo(
        pageHeight(),
        0,
      ),
    )
    await dragDown(within(drawer).getByText(drawerControlArgs.body), 300)
    await expect(screen.getByRole('dialog', { name: title })).toBeVisible()
    await expect(onOpenChange).not.toHaveBeenCalled()
    await closeDrawer()
  },
}

export const SwipeDirection: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedDrawer {...drawerControlArgs} position="right" />,
  play: async () => {
    const popup = await openDrawer()
    await expect(popup).toHaveAttribute('data-swipe-direction', 'right')
    await closeDrawer()
  },
}

export const BottomSpansWidth: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedDrawer {...drawerControlArgs} />,
  play: async () => {
    const popup = await openDrawer()
    await waitFor(() =>
      expect(popup.getBoundingClientRect().bottom).toBeCloseTo(pageHeight(), 0),
    )
    const box = popup.getBoundingClientRect()
    await expect(box.left).toBeCloseTo(0, 0)
    await expect(box.width).toBeCloseTo(pageWidth(), 0)
    await expect(box.top).toBeGreaterThan(pageHeight() / 2)
    await expect(
      Number.parseFloat(getComputedStyle(popup).borderTopLeftRadius),
    ).toBeGreaterThan(0)
    await expect(getComputedStyle(popup).borderBottomLeftRadius).toBe('0px')
    await closeDrawer()
  },
}

export const TopSpansWidth: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedDrawer {...drawerControlArgs} position="top" />,
  play: async () => {
    const popup = await openDrawer()
    await waitFor(() =>
      expect(popup.getBoundingClientRect().top).toBeCloseTo(0, 0),
    )
    const box = popup.getBoundingClientRect()
    await expect(box.left).toBeCloseTo(0, 0)
    await expect(box.width).toBeCloseTo(pageWidth(), 0)
    await expect(box.bottom).toBeLessThan(pageHeight() / 2)
    await closeDrawer()
  },
}

export const RightSpansHeight: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedDrawer {...drawerControlArgs} position="right" />,
  play: async () => {
    const popup = await openDrawer()
    await waitFor(() =>
      expect(popup.getBoundingClientRect().right).toBeCloseTo(pageWidth(), 0),
    )
    const box = popup.getBoundingClientRect()
    await expect(box.top).toBeCloseTo(0, 0)
    await expect(box.bottom).toBeCloseTo(pageHeight(), 0)
    await expect(box.width).toBeCloseTo(448, 0)
    await closeDrawer()
  },
}

export const LeftSpansHeight: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedDrawer {...drawerControlArgs} position="left" />,
  play: async () => {
    const popup = await openDrawer()
    await waitFor(() =>
      expect(popup.getBoundingClientRect().left).toBeCloseTo(0, 0),
    )
    const box = popup.getBoundingClientRect()
    await expect(box.top).toBeCloseTo(0, 0)
    await expect(box.bottom).toBeCloseTo(pageHeight(), 0)
    await expect(box.width).toBeCloseTo(448, 0)
    await closeDrawer()
  },
}

export const MobileGap: Story = {
  tags: ['!dev', '!autodocs'],
  globals: mobile,
  render: () => <ComposedDrawer {...drawerControlArgs} position="right" />,
  play: async () => {
    const popup = await openDrawer()
    await waitFor(() =>
      expect(popup.getBoundingClientRect().right).toBeCloseTo(pageWidth(), 0),
    )
    await expect(popup.getBoundingClientRect().left).toBeCloseTo(48, 0)
    await closeDrawer()
  },
}

export const StraightSquare: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedDrawer {...drawerControlArgs} variant="straight" />,
  play: async () => {
    const popup = await openDrawer()
    await waitFor(() =>
      expect(popup.getBoundingClientRect().bottom).toBeCloseTo(pageHeight(), 0),
    )
    await expect(getComputedStyle(popup).borderTopLeftRadius).toBe('0px')
    await closeDrawer()
  },
}

export const InsetWide: Story = {
  tags: ['!dev', '!autodocs'],
  globals: desktop,
  render: () => <ComposedDrawer {...drawerControlArgs} variant="inset" />,
  play: async () => {
    const popup = await openDrawer()
    await waitFor(() =>
      expect(popup.getBoundingClientRect().bottom).toBeCloseTo(
        pageHeight() - 16,
        0,
      ),
    )
    const box = popup.getBoundingClientRect()
    await expect(box.left).toBeCloseTo(16, 0)
    await expect(box.right).toBeCloseTo(pageWidth() - 16, 0)
    await expect(
      Number.parseFloat(getComputedStyle(popup).borderBottomLeftRadius),
    ).toBeGreaterThan(0)
    await closeDrawer()
  },
}

export const InsetMobile: Story = {
  tags: ['!dev', '!autodocs'],
  globals: mobile,
  render: () => <ComposedDrawer {...drawerControlArgs} variant="inset" />,
  play: async () => {
    const popup = await openDrawer()
    await waitFor(() =>
      expect(popup.getBoundingClientRect().bottom).toBeCloseTo(pageHeight(), 0),
    )
    const box = popup.getBoundingClientRect()
    await expect(box.left).toBeCloseTo(0, 0)
    await expect(box.width).toBeCloseTo(pageWidth(), 0)
    await expect(getComputedStyle(popup).borderBottomLeftRadius).toBe('0px')
    await closeDrawer()
  },
}

export const BarHidden: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedDrawer {...drawerControlArgs} />,
  play: async () => {
    const popup = await openDrawer()
    const bar = popup.querySelector('[data-slot="drawer-bar"]') as HTMLElement
    await expect(bar).toBeInTheDocument()
    await expect(isInaccessible(bar)).toBe(true)
    await closeDrawer()
  },
}

export const PanelScrollsInside: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ScrollingPanelDrawer />,
  play: async () => {
    const drawer = await screen.findByRole('dialog', { name: title })
    const viewport = drawer.querySelector(
      '[data-slot="scroll-area-viewport"]',
    ) as HTMLElement
    await waitFor(() =>
      expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight),
    )
    const box = popupOf(drawer).getBoundingClientRect()
    await expect(box.bottom).toBeLessThanOrEqual(pageHeight())
    await expect(
      within(drawer).getByRole('button', { name: actionLabel }),
    ).toBeVisible()
    await expect(
      within(drawer).getByRole('heading', { name: title }),
    ).toBeVisible()
    await closeDrawer()
  },
}

export const NotScrollable: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ScrollingPanelDrawer scrollable={false} />,
  play: async () => {
    const drawer = await screen.findByRole('dialog', { name: title })
    await expect(drawer.querySelector('[data-slot="drawer-panel"]')).not.toBe(
      null,
    )
    await expect(
      drawer.querySelector('[data-slot="scroll-area-viewport"]'),
    ).toBeNull()
    await closeDrawer()
  },
}

export const FirstSnapPoint: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <SnapPointsDrawer />,
  play: async () => {
    const popup = await openDrawer()
    await waitFor(() =>
      expect(popup.getBoundingClientRect().top).toBeCloseTo(
        pageHeight() - 300,
        0,
      ),
    )
    await expect(popup.getBoundingClientRect().height).toBeGreaterThan(300)
    await closeDrawer()
  },
}

export const DetachedTriggerOpens: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <DetachedTriggerDrawer />,
  play: async ({ canvasElement }) => {
    await screen.findByRole('dialog', { name: title })
    await closeDrawer()
    const button = within(canvasElement).getByRole('button', { name: trigger })
    await userEvent.click(button)
    await waitFor(() =>
      expect(screen.getByRole('dialog', { name: title })).toBeVisible(),
    )
    await expect(button).toHaveAttribute('data-popup-open')
    await closeDrawer()
  },
}

export const NestedBack: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <NestedDrawer />,
  play: async () => {
    const parent = await screen.findByRole('dialog', { name: title })
    await userEvent.click(
      within(parent).getByRole('button', { name: nestedTrigger }),
    )
    const nested = await screen.findByRole('dialog', { name: nestedTitle })
    await waitFor(() => expect(nested).toBeVisible())
    await waitFor(() =>
      expect(popupOf(parent)).toHaveAttribute('data-nested-drawer-open'),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: nestedTitle })).toBeNull(),
    )
    await expect(screen.getByRole('dialog', { name: title })).toBeVisible()
    await waitFor(() =>
      expect(popupOf(parent)).not.toHaveAttribute('data-nested-drawer-open'),
    )
    await closeDrawer()
  },
}

export const MenuItemKeepsOpen: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <MenuDrawer onOpenChange={onOpenChange} onSelect={onSelect} />,
  play: async () => {
    const drawer = await screen.findByRole('dialog', { name: menuLabel })
    await userEvent.click(
      within(drawer).getByRole('button', { name: 'Rename' }),
    )
    await expect(onSelect).toHaveBeenLastCalledWith('Rename')
    await expect(onOpenChange).not.toHaveBeenCalled()
    await expect(drawer).toHaveAttribute('data-open')
    await closeDrawer()
  },
}

export const MenuCloseCloses: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <MenuDrawer onOpenChange={onOpenChange} onSelect={onSelect} />,
  play: async () => {
    const drawer = await screen.findByRole('dialog', { name: menuLabel })
    await userEvent.click(
      within(drawer).getByRole('button', { name: 'Duplicate' }),
    )
    await expect(onSelect).toHaveBeenLastCalledWith('Duplicate')
    await expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'close-press' }),
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const CheckboxToggles: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <MenuDrawer onOpenChange={onOpenChange} />,
  play: async () => {
    const drawer = await screen.findByRole('dialog', { name: menuLabel })
    const item = within(drawer).getByRole('checkbox', { name: 'Show details' })
    await expect(item).toBeChecked()
    await userEvent.click(item)
    await expect(item).not.toBeChecked()
    await expect(onOpenChange).not.toHaveBeenCalled()
    await expect(drawer).toHaveAttribute('data-open')
    await closeDrawer()
  },
}

export const RadioSelects: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <MenuDrawer onOpenChange={onOpenChange} />,
  play: async () => {
    const drawer = await screen.findByRole('dialog', { name: menuLabel })
    const name = within(drawer).getByRole('radio', { name: 'Name' })
    const date = within(drawer).getByRole('radio', { name: 'Date' })
    await expect(name).toBeChecked()
    await userEvent.click(date)
    await expect(date).toBeChecked()
    await expect(name).not.toBeChecked()
    await expect(onOpenChange).not.toHaveBeenCalled()
    await closeDrawer()
  },
}

export const MenuNested: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <MenuDrawer />,
  play: async () => {
    const drawer = await screen.findByRole('dialog', { name: menuLabel })
    await userEvent.click(
      within(drawer).getByRole('button', { name: menuMoveTitle }),
    )
    const nested = await screen.findByRole('dialog', { name: menuMoveTitle })
    await waitFor(() => expect(nested).toBeVisible())
    await expect(
      within(nested).getByRole('button', { name: 'Archive' }),
    ).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: menuMoveTitle })).toBeNull(),
    )
    await closeDrawer()
  },
}

export const DisabledItem: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <SongActionsDrawer onDownload={onDownload} />,
  play: async () => {
    const drawer = await screen.findByRole('dialog')
    const item = within(drawer).getByRole('button', {
      name: 'Download for offline',
    })
    await expect(item).toBeDisabled()
    await expect(getComputedStyle(item).pointerEvents).toBe('none')
    item.click()
    await expect(onDownload).not.toHaveBeenCalled()
    await closeDrawer()
  },
}
