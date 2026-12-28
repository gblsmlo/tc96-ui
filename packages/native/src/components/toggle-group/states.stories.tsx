import type { Meta, StoryObj } from '@storybook/react-native'
import { ToggleGroup } from './toggle-group'
import { SpeedGroup } from './toggle-group-fixtures'

const meta = {
  title: 'Primitives/ToggleGroup/States',
  component: ToggleGroup,
  render: (args) => <SpeedGroup {...args} />,
} satisfies Meta<typeof ToggleGroup>

export default meta

type Story = StoryObj<typeof meta>

/** The choice cannot change now; the person cannot press any item. */
export const Disabled: Story = { args: { disabled: true } }

/** One of the choices is not available. */
export const DisabledItem: Story = {
  render: (args) => <SpeedGroup {...args} disabledItem="0.5" />,
}

/** The person can press more than one item. */
export const SeveralPressed: Story = {
  args: { defaultValue: ['1', '1.25'], multiple: true },
}
