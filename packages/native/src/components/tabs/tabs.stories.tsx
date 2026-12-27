import type { Meta, StoryObj } from '@storybook/react-native'
import { Tabs } from './tabs'
import { ModeTabs } from './tabs-fixtures'

const meta = {
  title: 'Primitives/Tabs',
  component: Tabs,
  render: (args) => <ModeTabs {...args} />,
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
