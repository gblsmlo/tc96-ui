import type { Meta, StoryObj } from '@storybook/react-native'
import { Tabs } from './tabs'
import { ModeTabs } from './tabs-fixtures'

const meta = {
  title: 'Primitives/Tabs/Variants',
  component: Tabs,
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

/** For tabs that head a section, where a filled pill weighs too much. */
export const Underline: Story = {
  render: (args) => <ModeTabs {...args} list={{ variant: 'underline' }} />,
}
