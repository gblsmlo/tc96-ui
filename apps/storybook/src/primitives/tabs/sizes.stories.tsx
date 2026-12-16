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
  title: 'Primitives/Tabs/Sizes',
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

export const Small: Story = {
  render: (args) => <ProjectTabs {...args} list={{ size: 'sm' }} />,
}

export const Large: Story = {
  render: (args) => <ProjectTabs {...args} list={{ size: 'lg' }} />,
}
