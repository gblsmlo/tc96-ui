import type { Meta, StoryObj } from '@storybook/react-native'
import { Tabs } from './tabs'
import { ModeTabs } from './tabs-fixtures'

const meta = {
  title: 'Primitives/Tabs/States',
  component: Tabs,
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

/** One of the tabs has nothing to show yet; the person cannot select it. */
export const DisabledTab: Story = {
  render: (args) => <ModeTabs {...args} disabledTab="dictation" />,
}
