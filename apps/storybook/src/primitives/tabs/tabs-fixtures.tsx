import { GearIcon, PulseIcon, SquaresFourIcon } from '@phosphor-icons/react'
import {
  Tabs,
  TabsList,
  type TabsListProps,
  TabsPanel,
  TabsTab,
} from '@tc96/primitives/tabs'
import type { ComponentProps } from 'react'
import { fn } from 'storybook/test'

const items = [
  { icon: SquaresFourIcon, label: 'Overview', value: 'overview' },
  { icon: PulseIcon, label: 'Activity', value: 'activity' },
  { icon: GearIcon, label: 'Settings', value: 'settings' },
] as const

export const [first, second, third] = items.map(({ label }) => label)

export const panelCopy: Record<(typeof items)[number]['value'], string> = {
  activity: 'Comments, edits and status changes from the last 7 days.',
  overview: 'A summary of the project, its owner and its latest release.',
  settings: 'Name, visibility and notification options for the project.',
}

export const onValueChange = fn()

export const tabsArgs = { defaultValue: 'overview', onValueChange }

interface ProjectTabsProps extends ComponentProps<typeof Tabs> {
  disabledTab?: boolean
  iconOnly?: boolean
  icons?: boolean
  keepMounted?: boolean
  list?: TabsListProps
}

export const ProjectTabs = ({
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

export const renderProjectTabs = (args: ComponentProps<typeof Tabs>) => (
  <ProjectTabs {...args} />
)

export const tabsDecorators = [
  (Story: () => React.ReactElement) => (
    <div className="w-md max-w-full">
      <Story />
    </div>
  ),
]

export const slotOf = (canvasElement: HTMLElement, slot: string) =>
  canvasElement.querySelector(`[data-slot="${slot}"]`) as HTMLElement
