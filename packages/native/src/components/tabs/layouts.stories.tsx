import type { Meta, StoryObj } from '@storybook/react-native'
import { Tabs } from './tabs'
import { ModeTabs } from './tabs-fixtures'

const meta = {
  title: 'Primitives/Tabs/Layouts',
  component: Tabs,
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

/** When the tabs lead the screen: they share its width. */
export const FullWidthList: Story = {
  render: (args) => <ModeTabs {...args} fullWidth />,
}
