import type { Meta, StoryObj } from '@storybook/react-native'
import { Switch } from './switch'
import { ReminderField } from './switch-fixtures'

const meta = {
  title: 'Primitives/Switch/Layouts',
  component: Switch,
} satisfies Meta<typeof Switch>

export default meta

type Story = StoryObj<typeof meta>

/** When the name is visible: the label shares the row and turns the switch too. */
export const WithLabel: Story = {
  render: (args) => <ReminderField {...args} />,
}
