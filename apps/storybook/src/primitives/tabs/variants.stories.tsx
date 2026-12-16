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
  title: 'Primitives/Tabs/Variants',
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

/** Plain tabs with a line under the active one. Choose it when the tabs sit on a page surface and a muted pill would be heavy. */
export const Underline: Story = {
  render: (args) => <ProjectTabs {...args} list={{ variant: 'underline' }} />,
}
