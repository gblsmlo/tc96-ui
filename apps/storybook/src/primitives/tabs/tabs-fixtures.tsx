import { GearIcon, PulseIcon, SquaresFourIcon } from '@phosphor-icons/react'
import {
  Tabs,
  TabsList,
  type TabsListProps,
  TabsPanel,
  TabsTab,
  type TabsTabProps,
} from '@tc96/primitives/tabs'
import type { ComponentProps, ComponentType } from 'react'

const items = [
  { icon: SquaresFourIcon, label: 'Overview', value: 'overview' },
  { icon: PulseIcon, label: 'Activity', value: 'activity' },
  { icon: GearIcon, label: 'Settings', value: 'settings' },
] as const

export const tabLabels = items.map(({ label }) => label)

export const panelCopy: Record<(typeof items)[number]['value'], string> = {
  activity: 'Comments, edits and status changes from the last 7 days.',
  overview: 'A summary of the project, its owner and its latest release.',
  settings: 'Name, visibility and notification options for the project.',
}

export const tabsArgs = { defaultValue: 'overview' }

export const TabsCanvas = (Story: ComponentType) => (
  <div className="w-md max-w-full">
    <Story />
  </div>
)

export type ProjectTabsProps = ComponentProps<typeof Tabs> & {
  disabledTab?: boolean
  iconOnly?: boolean
  icons?: boolean
  keepMounted?: boolean
  list?: TabsListProps
  secondTabSize?: TabsTabProps['size']
}

export const ProjectTabs = ({
  disabledTab = false,
  iconOnly = false,
  icons = false,
  keepMounted,
  list,
  secondTabSize,
  ...props
}: Readonly<ProjectTabsProps>) => (
  <Tabs {...props}>
    <TabsList {...list}>
      {items.map(({ icon: Icon, label, value }) => (
        <TabsTab
          aria-label={iconOnly ? label : undefined}
          disabled={disabledTab && value === 'settings'}
          key={value}
          size={value === 'activity' ? secondTabSize : undefined}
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

export const TabsWithDisabledFirstTab = (
  props: ComponentProps<typeof Tabs>,
) => (
  <Tabs {...props}>
    <TabsList>
      <TabsTab disabled value="overview">
        {tabLabels[0]}
      </TabsTab>
      <TabsTab value="activity">{tabLabels[1]}</TabsTab>
    </TabsList>
    <TabsPanel value="overview">{panelCopy.overview}</TabsPanel>
    <TabsPanel value="activity">{panelCopy.activity}</TabsPanel>
  </Tabs>
)
