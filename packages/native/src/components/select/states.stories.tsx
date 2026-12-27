import type { Meta, StoryObj } from '@storybook/react-native'
import { Select } from './select'
import { ThemeField } from './select-fixtures'

const meta = {
  title: 'Primitives/Select/States',
  component: Select,
  render: (args) => <ThemeField {...args} />,
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

/** An option is chosen; the person can open the list and change it. */
export const Selected: Story = { args: { defaultValue: 'dark' } }

/** The choice cannot change now; the person cannot open the list. */
export const Disabled: Story = { args: { disabled: true } }

/** One of the options is not available. */
export const DisabledOption: Story = {
  render: (args) => <ThemeField {...args} disabledOption="system" />,
}

/** No option was chosen; the person reads the error and picks one. */
export const Invalid: Story = {
  render: (args) => <ThemeField {...args} invalid />,
}
