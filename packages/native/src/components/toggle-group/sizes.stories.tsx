import type { Meta, StoryObj } from '@storybook/react-native'
import { ToggleGroup } from './toggle-group'
import { SpeedGroup } from './toggle-group-fixtures'

const meta = {
  title: 'Primitives/ToggleGroup/Sizes',
  component: ToggleGroup,
  render: (args) => <SpeedGroup {...args} />,
} satisfies Meta<typeof ToggleGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Small: Story = { args: { size: 'sm' } }

export const Large: Story = { args: { size: 'lg' } }
