import { Tabs, TabsList, TabsPanel, TabsTab } from '@tc96/primitives/tabs'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ProjectTabs, TabsCanvas, tabsArgs } from './tabs-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Tabs',
  component: Tabs,
  subcomponents: { TabsList, TabsPanel, TabsTab },
  tags: ['autodocs'],
  decorators: [TabsCanvas],
  args: { ...tabsArgs, onValueChange: fn() },
  render: (args) => <ProjectTabs {...args} />,
})

export const Default = meta.story()
