import type { Meta, StoryObj } from '@storybook/react-native'
import { Tabs } from './tabs'
import { ModeTabs } from './tabs-fixtures'

const meta = {
  title: 'Primitives/Tabs/Sizes',
  component: Tabs,
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

export const Small: Story = {
  render: (args) => <ModeTabs {...args} list={{ size: 'sm' }} />,
}

export const Large: Story = {
  render: (args) => <ModeTabs {...args} list={{ size: 'lg' }} />,
}
