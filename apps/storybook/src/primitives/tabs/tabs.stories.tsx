import { GearIcon, PulseIcon, SquaresFourIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Tabs,
  TabsList,
  type TabsListProps,
  TabsPanel,
  TabsTab,
} from '@tc96/ui/tabs'
import type { ComponentProps } from 'react'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'

const items = [
  { icon: SquaresFourIcon, label: 'Overview', value: 'overview' },
  { icon: PulseIcon, label: 'Activity', value: 'activity' },
  { icon: GearIcon, label: 'Settings', value: 'settings' },
] as const

const [first, second, third] = items.map(({ label }) => label)

const panelCopy: Record<(typeof items)[number]['value'], string> = {
  activity: 'Comments, edits and status changes from the last 7 days.',
  overview: 'A summary of the project, its owner and its latest release.',
  settings: 'Name, visibility and notification options for the project.',
}

const onValueChange = fn()

interface ProjectTabsProps extends ComponentProps<typeof Tabs> {
  disabledTab?: boolean
  iconOnly?: boolean
  icons?: boolean
  keepMounted?: boolean
  list?: TabsListProps
}

const ProjectTabs = ({
  disabledTab = false,
  iconOnly = false,
  icons = false,
  keepMounted,
  list,
  ...props
}: Readonly<ProjectTabsProps>) => (
  <Tabs {...props}>
    <TabsList {...list}>
      {items.map(({ icon: Icon, label, value }) => (
        <TabsTab
          aria-label={iconOnly ? label : undefined}
          disabled={disabledTab && value === 'settings'}
          key={value}
          value={value}
        >
          {icons || iconOnly ? <Icon aria-hidden="true" /> : null}
          {iconOnly ? null : label}
        </TabsTab>
      ))}
    </TabsList>
    {items.map(({ value }) => (
      <TabsPanel keepMounted={keepMounted} key={value} value={value}>
        <p className="text-muted-foreground text-sm">{panelCopy[value]}</p>
      </TabsPanel>
    ))}
  </Tabs>
)

const meta = {
  args: { defaultValue: 'overview', onValueChange },
  beforeEach: () => {
    onValueChange.mockClear()
  },
  component: Tabs,
  decorators: [
    (Story) => (
      <div className="w-md max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  render: (args) => <ProjectTabs {...args} />,
  subcomponents: { TabsList, TabsPanel, TabsTab },
  title: 'Primitives/Tabs',
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

const slotOf = (canvasElement: HTMLElement, slot: string) =>
  canvasElement.querySelector(`[data-slot="${slot}"]`) as HTMLElement

export const Default: Story = {
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement)
    const firstTab = canvas.getByRole('tab', { name: first })
    const secondTab = canvas.getByRole('tab', { name: second })

    await step('Only the active panel is mounted', async () => {
      await expect(canvas.getAllByRole('tabpanel')).toHaveLength(1)
      await expect(canvas.queryByText(panelCopy.activity)).toBeNull()
    })

    await step('A tab controls its panel', async () => {
      const panel = canvas.getByRole('tabpanel', { name: first })
      await expect(firstTab).toHaveAttribute('aria-controls', panel.id)
      await expect(panel).toHaveAttribute('aria-labelledby', firstTab.id)
    })

    await step('Pressing a tab selects it', async () => {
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
    })
  },
}

export const Underline: Story = {
  render: (args) => <ProjectTabs {...args} list={{ variant: 'underline' }} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const list = canvas.getByRole('tablist')
    const indicator = slotOf(canvasElement, 'tab-indicator')
    const secondTab = canvas.getByRole('tab', { name: second })
    await userEvent.click(secondTab)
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

export const Sizes: Story = {
  render: () => (
    <Tabs defaultValue="overview">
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
    await expect(canvas.getByRole('tablist')).toHaveAttribute('data-size', 'sm')
    const firstTab = canvas.getByRole('tab', { name: first })
    const secondTab = canvas.getByRole('tab', { name: second })
    await expect(firstTab).toHaveAttribute('data-size', 'sm')
    await expect(secondTab).toHaveAttribute('data-size', 'lg')
    await expect(secondTab.getBoundingClientRect().height).toBeGreaterThan(
      firstTab.getBoundingClientRect().height,
    )
  },
}

export const WithIcons: Story = {
  render: (args) => <ProjectTabs {...args} icons />,
}

export const IconOnly: Story = {
  render: (args) => <ProjectTabs {...args} iconOnly />,
}

export const FullWidth: Story = {
  render: (args) => <ProjectTabs {...args} list={{ className: 'w-full' }} />,
}

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('The list sits beside the panels', async () => {
      await expect(slotOf(canvasElement, 'tabs')).toHaveAttribute(
        'data-orientation',
        'vertical',
      )
      const list = canvas.getByRole('tablist').getBoundingClientRect()
      const panel = canvas.getByRole('tabpanel').getBoundingClientRect()
      await expect(panel.left).toBeGreaterThanOrEqual(list.right)
      await expect(panel.top).toBeCloseTo(list.top, 0)
    })

    await step('Up and down arrows move focus', async () => {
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
    })
  },
}

export const DisabledTab: Story = {
  render: (args) => <ProjectTabs {...args} disabledTab />,
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement)
    const thirdTab = canvas.getByRole('tab', { name: third })

    await step('The disabled tab is marked but stays focusable', async () => {
      await expect(thirdTab).toHaveAttribute('aria-disabled', 'true')
      await expect(thirdTab).toHaveAttribute('data-disabled')
      await expect(thirdTab).not.toHaveAttribute('disabled')
      await userEvent.tab()
      await userEvent.keyboard('{End}')
      await expect(thirdTab).toHaveFocus()
    })

    await step('Enter and Space do not select it', async () => {
      await userEvent.keyboard('{Enter}')
      await userEvent.keyboard(' ')
      await expect(args.onValueChange).not.toHaveBeenCalled()
      await expect(thirdTab).toHaveAttribute('aria-selected', 'false')
      await expect(canvas.getByText(panelCopy.overview)).toBeVisible()
    })

    await step('A press does not select it', async () => {
      await expect(getComputedStyle(thirdTab).pointerEvents).toBe('none')
      thirdTab.click()
      await expect(args.onValueChange).not.toHaveBeenCalled()
      await expect(thirdTab).toHaveAttribute('aria-selected', 'false')
    })
  },
}

export const ActivateOnFocus: Story = {
  render: (args) => <ProjectTabs {...args} list={{ activateOnFocus: true }} />,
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

export const StopFocusAtEnds: Story = {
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

export const Controlled: Story = {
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

export const KeepMounted: Story = {
  render: (args) => <ProjectTabs {...args} keepMounted />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const hidden = canvas.getByText(panelCopy.activity)
    await expect(hidden).not.toBeVisible()
    await expect(hidden.parentElement).toHaveAttribute('hidden')
    await expect(hidden.parentElement).toHaveAttribute('data-hidden')
    await userEvent.click(canvas.getByRole('tab', { name: second }))
    await waitFor(() => expect(hidden).toBeVisible())
    await waitFor(() =>
      expect(canvas.getByText(panelCopy.overview)).not.toBeVisible(),
    )
  },
}

export const FirstEnabledTabByDefault: Story = {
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
  tags: ['!dev', '!autodocs'],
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

export const IndicatorFollowsActiveTab: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const indicator = slotOf(canvasElement, 'tab-indicator')
    const secondTab = canvas.getByRole('tab', { name: second })
    await userEvent.click(secondTab)
    await waitFor(() => {
      const bar = indicator.getBoundingClientRect()
      const tab = secondTab.getBoundingClientRect()
      expect(bar.left).toBeCloseTo(tab.left, 0)
      expect(bar.width).toBeCloseTo(tab.width, 0)
      expect(bar.height).toBeCloseTo(tab.height, 0)
    })
  },
}

export const PanelInTabOrder: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('tabpanel')).toHaveFocus()
  },
}

export const ArrowKeysMoveFocus: Story = {
  tags: ['!dev', '!autodocs'],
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

export const HomeAndEndKeys: Story = {
  tags: ['!dev', '!autodocs'],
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
  tags: ['!dev', '!autodocs'],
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
  tags: ['!dev', '!autodocs'],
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

export const FocusRing: Story = {
  tags: ['!dev', '!autodocs'],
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
