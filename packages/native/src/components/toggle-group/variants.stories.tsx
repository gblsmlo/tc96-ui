import type { Meta, StoryObj } from '@storybook/react-native'
import { ToggleGroup } from './toggle-group'
import { SpeedGroup } from './toggle-group-fixtures'

const meta = {
  title: 'Primitives/ToggleGroup/Variants',
  component: ToggleGroup,
  render: (args) => <SpeedGroup {...args} />,
} satisfies Meta<typeof ToggleGroup>

export default meta

type Story = StoryObj<typeof meta>

/** For a group that stands alone and needs an edge to read as one control. */
export const Outline: Story = { args: { variant: 'outline' } }
