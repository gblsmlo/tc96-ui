import { Tabs } from '@tc96/primitives/tabs'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ProjectTabs, TabsCanvas, tabsArgs } from './tabs-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Tabs/States',
  component: Tabs,
  tags: ['!autodocs'],
  decorators: [TabsCanvas],
  args: { ...tabsArgs, onValueChange: fn() },
  render: (args) => <ProjectTabs {...args} />,
})

/** The section is not available; the user can focus its tab but not open it. */
export const DisabledTab = meta.story({
  render: (args) => <ProjectTabs {...args} disabledTab />,
})
