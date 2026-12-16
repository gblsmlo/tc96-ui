import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sidebar } from '@tc96/primitives/sidebar'
import { useState } from 'react'
import {
  expect,
  fireEvent,
  fn,
  screen,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import {
  ComposedSidebar,
  type ComposedSidebarProps,
  collapsedToIconsArgs,
  desktop,
  onItemClick,
  renderCollapsed,
  renderDisabledItem,
  renderSidebar,
} from './sidebar-fixtures.tsx'

const mobile = { viewport: { isRotated: false, value: 'mobile2' } }

const cookieName = 'sidebar_state'

const tooltipTimeout = 5000

const onOpenChange = fn()

const sidebarOf = (canvasElement: HTMLElement) => {
  const sidebar = canvasElement.querySelector('[data-slot="sidebar"]')
  if (!(sidebar instanceof HTMLElement))
    throw new Error('The sidebar did not render.')
  return sidebar
}

const containerOf = (canvasElement: HTMLElement) => {
  const container = canvasElement.querySelector(
    '[data-slot="sidebar-container"]',
  )
  if (!(container instanceof HTMLElement))
    throw new Error('The sidebar container did not render.')
  return container
}

const triggerOf = (canvasElement: HTMLElement) =>
  within(within(canvasElement).getByRole('main')).getByRole('button', {
    name: 'Toggle Sidebar',
  })

const expectState = (sidebar: HTMLElement, state: 'expanded' | 'collapsed') =>
  waitFor(() => expect(sidebar).toHaveAttribute('data-state', state))

const pointAt = async (element: HTMLElement) => {
  const { height, left, top, width } = element.getBoundingClientRect()
  await userEvent.pointer({
    coords: { clientX: left + width / 2, clientY: top + height / 2 },
    target: element,
  })
}

const tooltipPopups = () => [
  ...document.querySelectorAll<HTMLElement>('[data-slot="tooltip-popup"]'),
]

const ControlledSidebar = (props: ComposedSidebarProps) => {
  const [open, setOpen] = useState(true)
  return (
    <ComposedSidebar
      {...props}
      onOpenChange={(next) => {
        onOpenChange(next)
        setOpen(next)
      }}
      open={open}
    />
  )
}

const meta = {
  beforeEach: () => {
    onItemClick.mockClear()
    onOpenChange.mockClear()
    return () => cookieStore.delete(cookieName)
  },
  component: Sidebar,
  globals: desktop,
  parameters: { layout: 'fullscreen' },
  render: renderSidebar,
  tags: ['!dev', '!autodocs'],
  title: 'Primitives/Sidebar/Behaviors',
} satisfies Meta<typeof Sidebar>

export default meta

type Story = StoryObj<typeof meta>

export const TriggerTogglesSidebar: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const sidebar = sidebarOf(canvasElement)
    const trigger = triggerOf(canvasElement)
    await expectState(sidebar, 'expanded')
    await userEvent.click(trigger)
    await expectState(sidebar, 'collapsed')
    await userEvent.click(trigger)
    await expectState(sidebar, 'expanded')
  },
}

export const ShortcutTogglesSidebar: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const sidebar = sidebarOf(canvasElement)
    await expectState(sidebar, 'expanded')
    await userEvent.keyboard('{Control>}b{/Control}')
    await expectState(sidebar, 'collapsed')
    await userEvent.keyboard('{Meta>}b{/Meta}')
    await expectState(sidebar, 'expanded')
  },
}

export const RailTogglesSidebar: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const sidebar = sidebarOf(canvasElement)
    const rail = canvas.getByTitle('Toggle Sidebar')
    await expectState(sidebar, 'expanded')
    await userEvent.click(rail)
    await expectState(sidebar, 'collapsed')
    await userEvent.click(rail)
    await expectState(sidebar, 'expanded')
  },
}

export const OpenChangeReportsEveryToggle: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const sidebar = sidebarOf(canvasElement)
    const trigger = triggerOf(canvasElement)
    await userEvent.click(trigger)
    await expectState(sidebar, 'collapsed')
    await expect(onOpenChange).toHaveBeenLastCalledWith(false)
    await userEvent.keyboard('{Control>}b{/Control}')
    await expectState(sidebar, 'expanded')
    await expect(onOpenChange).toHaveBeenLastCalledWith(true)
    await expect(onOpenChange).toHaveBeenCalledTimes(2)
  },
  render: (args) => <ControlledSidebar {...args} />,
}

export const CookieKeepsToggledState: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const trigger = triggerOf(canvasElement)
    const savedValue = async () => (await cookieStore.get(cookieName))?.value
    await userEvent.click(trigger)
    await waitFor(async () => expect(await savedValue()).toBe('false'))
    await userEvent.click(trigger)
    await waitFor(async () => expect(await savedValue()).toBe('true'))
  },
}

export const DisabledIgnoresClicks: Story = {
  render: renderDisabledItem,
  play: async ({ canvas, userEvent }) => {
    const projects = canvas.getByRole('button', { name: 'Projects' })
    const tasks = canvas.getByRole('button', { name: 'Tasks' })
    projects.focus()
    await expect(projects).toHaveFocus()
    await userEvent.tab()
    await expect(tasks).not.toHaveFocus()
    await expect(
      canvas.getByRole('button', { name: 'Task options' }),
    ).toHaveFocus()
    await fireEvent.click(tasks)
    await expect(onItemClick).not.toHaveBeenCalled()
  },
}

export const LinkItemsKeepMenuButtonProps: Story = {
  play: async ({ canvas }) => {
    const overview = canvas.getByRole('link', { name: 'Overview' })
    await expect(overview).toHaveAttribute('data-slot', 'sidebar-menu-button')
    await expect(overview).toHaveAttribute('data-active', 'true')
    await expect(canvas.queryByRole('button', { name: 'Overview' })).toBeNull()
  },
  render: (args) => <ComposedSidebar {...args} linkItems />,
}

export const ActiveItemIsMarked: Story = {
  play: async ({ canvas }) => {
    const overview = canvas.getByRole('button', { name: 'Overview' })
    const projects = canvas.getByRole('button', { name: 'Projects' })
    await expect(overview).toHaveAttribute('data-active', 'true')
    await expect(projects).toHaveAttribute('data-active', 'false')
    await expect(getComputedStyle(overview).backgroundColor).not.toBe(
      getComputedStyle(projects).backgroundColor,
    )
  },
}

export const IconCollapseHidesBadgeAndActions: Story = {
  args: { collapsible: 'icon' },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const badge = canvas.getByText('12')
    const taskAction = canvas.getByRole('button', { name: 'Task options' })
    const groupAction = canvas.getByRole('button', { name: 'Add project' })
    await expect(badge).toBeVisible()
    await expect(taskAction).toBeVisible()
    await expect(groupAction).toBeVisible()
    await userEvent.click(triggerOf(canvasElement))
    await waitFor(() => expect(badge).not.toBeVisible())
    await expect(taskAction).not.toBeVisible()
    await expect(groupAction).not.toBeVisible()
  },
}

export const IconCollapseNarrowsSidebar: Story = {
  args: { collapsible: 'icon' },
  play: async ({ canvasElement, userEvent }) => {
    const container = containerOf(canvasElement)
    await expect(container.getBoundingClientRect().width).toBe(256)
    await userEvent.click(triggerOf(canvasElement))
    await waitFor(() =>
      expect(Math.round(container.getBoundingClientRect().width)).toBe(48),
    )
  },
}

export const OffcanvasCollapseWidensInset: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const inset = canvas.getByRole('main')
    const pageWidth = document.documentElement.clientWidth
    await expect(Math.round(inset.getBoundingClientRect().width)).toBeLessThan(
      pageWidth,
    )
    await userEvent.click(triggerOf(canvasElement))
    await waitFor(() =>
      expect(Math.round(inset.getBoundingClientRect().width)).toBe(pageWidth),
    )
    await expect(
      containerOf(canvasElement).getBoundingClientRect().right,
    ).toBeLessThanOrEqual(0)
  },
}

export const StaticSidebarIgnoresToggle: Story = {
  args: { collapsible: 'none' },
  play: async ({ canvasElement, userEvent }) => {
    const sidebar = sidebarOf(canvasElement)
    await expect(sidebar.getBoundingClientRect().width).toBe(256)
    await userEvent.click(triggerOf(canvasElement))
    await expect(onOpenChange).toHaveBeenCalledWith(false)
    await expect(sidebar).toBeVisible()
    await expect(sidebar.getBoundingClientRect().width).toBe(256)
  },
  render: (args) => <ControlledSidebar {...args} />,
}

export const TooltipOpensWhenCollapsed: Story = {
  args: collapsedToIconsArgs,
  render: renderCollapsed,
  play: async ({ canvas, userEvent }) => {
    const projects = canvas.getByRole('button', { name: 'Projects' })
    await pointAt(projects)
    const label = await screen.findByText(
      'Projects',
      { selector: '[data-slot="tooltip-popup"] *' },
      { timeout: tooltipTimeout },
    )
    const popup = label.closest<HTMLElement>('[data-slot="tooltip-popup"]')
    await waitFor(() => expect(popup).toBeVisible(), {
      timeout: tooltipTimeout,
    })
    await expect(popup).toHaveAttribute('data-side', 'right')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(tooltipPopups()).toHaveLength(0), {
      timeout: tooltipTimeout,
    })
  },
}

export const TooltipStaysHiddenWhenExpanded: Story = {
  args: { collapsible: 'icon' },
  play: async ({ canvas, userEvent }) => {
    const projects = canvas.getByRole('button', { name: 'Projects' })
    await pointAt(projects)
    await waitFor(() => expect(projects).toHaveAttribute('data-popup-open'), {
      timeout: tooltipTimeout,
    })
    await expect(tooltipPopups().some((popup) => popup.checkVisibility())).toBe(
      false,
    )
    await userEvent.keyboard('{Escape}')
  },
}

export const HoverActionShowsOnFocus: Story = {
  play: async ({ canvas }) => {
    const action = canvas.getByRole('button', { name: 'Task options' })
    const tasks = canvas.getByRole('button', { name: 'Tasks' })
    await expect(action).not.toBeVisible()
    tasks.focus()
    await expect(tasks).toHaveFocus()
    await waitFor(() => expect(action).toBeVisible())
  },
  render: (args) => <ComposedSidebar {...args} showActionOnHover />,
}

export const MobileTriggerOpensSheet: Story = {
  globals: mobile,
  play: async ({ canvasElement, userEvent }) => {
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(triggerOf(canvasElement))
    const dialog = await screen.findByRole('dialog')
    await expect(dialog).toHaveAccessibleName('Sidebar')
    await waitFor(() =>
      expect(
        within(dialog).getByRole('button', { name: 'Overview' }),
      ).toBeVisible(),
    )
    await userEvent.click(screen.getByLabelText('Close'))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const MobileBackdropClosesSheet: Story = {
  globals: mobile,
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(triggerOf(canvasElement))
    await screen.findByRole('dialog')
    const backdrop = document.querySelector('[data-slot="sheet-backdrop"]')
    await userEvent.click(backdrop as HTMLElement)
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const MobileShortcutTogglesSheet: Story = {
  globals: mobile,
  play: async ({ userEvent }) => {
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.keyboard('{Control>}b{/Control}')
    const dialog = await screen.findByRole('dialog')
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.keyboard('{Control>}b{/Control}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}
