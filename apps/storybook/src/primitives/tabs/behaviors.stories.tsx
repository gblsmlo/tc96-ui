import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@tc96/primitives/tabs'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import {
  first,
  onValueChange,
  ProjectTabs,
  panelCopy,
  renderProjectTabs,
  second,
  slotOf,
  tabsArgs,
  tabsDecorators,
  third,
} from './tabs-fixtures'

const meta = {
  args: tabsArgs,
  beforeEach: () => {
    onValueChange.mockClear()
  },
  component: Tabs,
  decorators: tabsDecorators,
  render: renderProjectTabs,
  tags: ['!autodocs'],
  title: 'Primitives/Tabs/Behaviors',
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

const underlineList = {
  render: (args) => <ProjectTabs {...args} list={{ variant: 'underline' }} />,
} satisfies Story

const activateOnFocusList = {
  render: (args) => <ProjectTabs {...args} list={{ activateOnFocus: true }} />,
} satisfies Story

export const OnlyTheActivePanelIsMounted: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getAllByRole('tabpanel')).toHaveLength(1)
    await expect(canvas.queryByText(panelCopy.activity)).toBeNull()
  },
}

export const TabControlsItsPanel: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const firstTab = canvas.getByRole('tab', { name: first })
    const panel = canvas.getByRole('tabpanel', { name: first })
    await expect(firstTab).toHaveAttribute('aria-controls', panel.id)
    await expect(panel).toHaveAttribute('aria-labelledby', firstTab.id)
  },
}

export const PressingATabSelectsIt: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const firstTab = canvas.getByRole('tab', { name: first })
    const secondTab = canvas.getByRole('tab', { name: second })
    await expect(firstTab).toHaveAttribute('aria-selected', 'true')
    await expect(secondTab).toHaveAttribute('aria-selected', 'false')
    await userEvent.click(secondTab)
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'activity',
      expect.objectContaining({ reason: 'none' }),
    )
    await expect(secondTab).toHaveAttribute('aria-selected', 'true')
    await expect(secondTab).toHaveAttribute('data-active')
    await expect(firstTab).toHaveAttribute('aria-selected', 'false')
    await expect(firstTab).not.toHaveAttribute('data-active')
    await expect(canvas.getByText(panelCopy.activity)).toBeVisible()
    await waitFor(() =>
      expect(canvas.queryByText(panelCopy.overview)).toBeNull(),
    )
    await expect(canvas.getAllByRole('tabpanel')).toHaveLength(1)
  },
}

export const IndicatorFollowsActiveTab: Story = {
  tags: ['!dev'],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const indicator = slotOf(canvasElement, 'tab-indicator')
    const secondTab = canvas.getByRole('tab', { name: second })
    await userEvent.click(secondTab)
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'activity',
      expect.anything(),
    )
    await waitFor(() => {
      const bar = indicator.getBoundingClientRect()
      const tab = secondTab.getBoundingClientRect()
      expect(bar.left).toBeCloseTo(tab.left, 0)
      expect(bar.width).toBeCloseTo(tab.width, 0)
      expect(bar.height).toBeCloseTo(tab.height, 0)
    })
  },
}

export const UnderlineIndicatorFollowsActiveTab: Story = {
  ...underlineList,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const list = canvas.getByRole('tablist')
    const indicator = slotOf(canvasElement, 'tab-indicator')
    const secondTab = canvas.getByRole('tab', { name: second })
    await userEvent.click(secondTab)
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'activity',
      expect.anything(),
    )
    await waitFor(() => {
      const bar = indicator.getBoundingClientRect()
      const tab = secondTab.getBoundingClientRect()
      expect(bar.height).toBe(2)
      expect(bar.left).toBeCloseTo(tab.left, 0)
      expect(bar.width).toBeCloseTo(tab.width, 0)
      expect(bar.bottom).toBeCloseTo(list.getBoundingClientRect().bottom + 1, 0)
    })
  },
}

export const TabSizeOverridesTheListSize: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList size="sm">
        <TabsTab value="overview">{first}</TabsTab>
        <TabsTab size="lg" value="activity">
          {second}
        </TabsTab>
      </TabsList>
    </Tabs>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const firstTab = canvas.getByRole('tab', { name: first })
    const secondTab = canvas.getByRole('tab', { name: second })
    await expect(secondTab.getBoundingClientRect().height).toBeGreaterThan(
      firstTab.getBoundingClientRect().height,
    )
  },
}

export const VerticalListSitsBesideThePanel: Story = {
  args: { orientation: 'vertical' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const list = canvas.getByRole('tablist').getBoundingClientRect()
    const panel = canvas.getByRole('tabpanel').getBoundingClientRect()
    await expect(panel.left).toBeGreaterThanOrEqual(list.right)
    await expect(panel.top).toBeCloseTo(list.top, 0)
  },
}

export const VerticalArrowsMoveFocusUpAndDown: Story = {
  args: { orientation: 'vertical' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('tablist')).toHaveAttribute(
      'aria-orientation',
      'vertical',
    )
    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    await expect(canvas.getByRole('tab', { name: second })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('tab', { name: second })).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
  },
}

const disabledTab = {
  render: (args) => <ProjectTabs {...args} disabledTab />,
} satisfies Story

export const DisabledTabStaysReachableByKeyboard: Story = {
  ...disabledTab,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const thirdTab = canvas.getByRole('tab', { name: third })
    await expect(thirdTab).toHaveAttribute('aria-disabled', 'true')
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await userEvent.keyboard('{ArrowRight}')
    await expect(thirdTab).toHaveFocus()
  },
}

export const DisabledTabIgnoresEnterAndSpace: Story = {
  ...disabledTab,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const thirdTab = canvas.getByRole('tab', { name: third })
    await userEvent.tab()
    await userEvent.keyboard('{End}')
    await expect(thirdTab).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(thirdTab).toHaveAttribute('aria-selected', 'false')
    await expect(canvas.getByText(panelCopy.overview)).toBeVisible()
  },
}

export const DisabledTabIgnoresPress: Story = {
  ...disabledTab,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const thirdTab = canvas.getByRole('tab', { name: third })
    thirdTab.click()
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(thirdTab).toHaveAttribute('aria-selected', 'false')
  },
}

export const ArrowKeysSelectWhenActivatingOnFocus: Story = {
  ...activateOnFocusList,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    const secondTab = canvas.getByRole('tab', { name: second })
    await expect(secondTab).toHaveFocus()
    await expect(secondTab).toHaveAttribute('aria-selected', 'true')
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'activity',
      expect.anything(),
    )
    await expect(canvas.getByText(panelCopy.activity)).toBeVisible()
  },
}

export const FocusStopsAtTheEndsWhenLoopFocusIsOff: Story = {
  render: (args) => <ProjectTabs {...args} list={{ loopFocus: false }} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
    await userEvent.keyboard('{End}')
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('tab', { name: third })).toHaveFocus()
  },
}

export const ControlledTabStaysSelectedUntilTheValueChanges: Story = {
  args: { defaultValue: undefined, value: 'overview' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('tab', { name: second }))
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'activity',
      expect.anything(),
    )
    await expect(canvas.getByRole('tab', { name: first })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    await expect(canvas.getByText(panelCopy.overview)).toBeVisible()
    await expect(canvas.queryByText(panelCopy.activity)).toBeNull()
  },
}

export const KeepMountedPanelsStayHidden: Story = {
  render: (args) => <ProjectTabs {...args} keepMounted />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const hidden = canvas.getByText(panelCopy.activity)
    await expect(hidden).not.toBeVisible()
    await expect(hidden.parentElement).toHaveAttribute('hidden')
    await expect(hidden.parentElement).toHaveAttribute('data-hidden')
    await userEvent.click(canvas.getByRole('tab', { name: second }))
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'activity',
      expect.anything(),
    )
    await waitFor(() => expect(hidden).toBeVisible())
    await waitFor(() =>
      expect(canvas.getByText(panelCopy.overview)).not.toBeVisible(),
    )
  },
}

export const SelectsTheFirstEnabledTabWhenNoValueIsGiven: Story = {
  tags: ['!dev'],
  args: { defaultValue: undefined },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTab disabled value="overview">
          {first}
        </TabsTab>
        <TabsTab value="activity">{second}</TabsTab>
      </TabsList>
      <TabsPanel value="overview">{panelCopy.overview}</TabsPanel>
      <TabsPanel value="activity">{panelCopy.activity}</TabsPanel>
    </Tabs>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(() =>
      expect(canvas.getByRole('tab', { name: second })).toHaveAttribute(
        'aria-selected',
        'true',
      ),
    )
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'activity',
      expect.objectContaining({ reason: 'initial' }),
    )
    await expect(canvas.getByText(panelCopy.activity)).toBeVisible()
  },
}

export const TabOrderLeadsFromTheTabToItsPanel: Story = {
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('tabpanel')).toHaveFocus()
  },
}

export const ArrowKeysMoveFocus: Story = {
  tags: ['!dev'],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const secondTab = canvas.getByRole('tab', { name: second })
    await userEvent.tab()
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(secondTab).toHaveFocus()
    await expect(secondTab).toHaveAttribute('aria-selected', 'false')
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
}

export const HomeAndEndMoveFocusToTheFirstAndLastTab: Story = {
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await userEvent.keyboard('{End}')
    await expect(canvas.getByRole('tab', { name: third })).toHaveFocus()
    await userEvent.keyboard('{Home}')
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
  },
}

export const EnterOrSpaceSelects: Story = {
  tags: ['!dev'],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('tab', { name: second })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      'activity',
      expect.anything(),
    )
    await userEvent.keyboard('{ArrowRight}')
    await userEvent.keyboard(' ')
    await expect(canvas.getByRole('tab', { name: third })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      'settings',
      expect.anything(),
    )
    await expect(args.onValueChange).toHaveBeenCalledTimes(2)
  },
}

export const FocusLoops: Story = {
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('tab', { name: third })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
  },
}

export const ArrowLeftMovesFocusToPreviousTab: Story = {
  tags: ['!dev'],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('tab', { name: third })).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('tab', { name: second })).toHaveFocus()
    await expect(canvas.getByRole('tab', { name: first })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
}

export const EnterShowsThePanelOfTheFocusedTab: Story = {
  tags: ['!dev'],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('tab', { name: second })).toHaveFocus()
    await expect(canvas.getByText(panelCopy.overview)).toBeVisible()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('tabpanel', { name: second })).toBeVisible()
    await expect(canvas.getByText(panelCopy.activity)).toBeVisible()
    await waitFor(() =>
      expect(canvas.queryByText(panelCopy.overview)).toBeNull(),
    )
    await userEvent.keyboard('{ArrowRight}')
    await userEvent.keyboard(' ')
    await expect(canvas.getByRole('tabpanel', { name: third })).toBeVisible()
    await expect(canvas.getByText(panelCopy.settings)).toBeVisible()
    await waitFor(() =>
      expect(canvas.queryByText(panelCopy.activity)).toBeNull(),
    )
    await expect(canvas.getAllByRole('tabpanel')).toHaveLength(1)
    await expect(args.onValueChange).toHaveBeenCalledTimes(2)
  },
}

export const HomeAndEndShowFirstAndLastPanelWhenActivatingOnFocus: Story = {
  tags: ['!dev'],
  ...activateOnFocusList,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await userEvent.keyboard('{End}')
    await expect(canvas.getByRole('tab', { name: third })).toHaveFocus()
    await expect(canvas.getByRole('tabpanel', { name: third })).toBeVisible()
    await expect(canvas.getByText(panelCopy.settings)).toBeVisible()
    await waitFor(() =>
      expect(canvas.queryByText(panelCopy.overview)).toBeNull(),
    )
    await userEvent.keyboard('{Home}')
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
    await expect(canvas.getByRole('tabpanel', { name: first })).toBeVisible()
    await expect(canvas.getByText(panelCopy.overview)).toBeVisible()
    await waitFor(() =>
      expect(canvas.queryByText(panelCopy.settings)).toBeNull(),
    )
    await expect(args.onValueChange).toHaveBeenCalledTimes(2)
  },
}

export const ShowsFocusRingOnKeyboardFocus: Story = {
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    const tab = within(canvasElement).getByRole('tab', { name: first })
    await expect(getComputedStyle(tab).boxShadow).toBe('none')
    await userEvent.tab()
    await expect(tab).toHaveFocus()
    await expect(tab.matches(':focus-visible')).toBe(true)
    await waitFor(() =>
      expect(getComputedStyle(tab).boxShadow).not.toBe('none'),
    )
  },
}
