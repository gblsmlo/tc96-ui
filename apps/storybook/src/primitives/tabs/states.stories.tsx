import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs } from '@tc96/primitives/tabs'
import {
  ProjectTabs,
  renderProjectTabs,
  tabsArgs,
  tabsDecorators,
} from './tabs-fixtures'

const meta = {
  args: tabsArgs,
  component: Tabs,
  decorators: tabsDecorators,
  render: renderProjectTabs,
  tags: ['!autodocs'],
  title: 'Primitives/Tabs/States',
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

/** One tab is dimmed and cannot be selected, but stays in the arrow-key order. The user can still use every other tab. */
export const DisabledTab: Story = {
  render: (args) => <ProjectTabs {...args} disabledTab />,
}
