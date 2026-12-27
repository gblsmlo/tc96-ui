import type { Meta, StoryObj } from '@storybook/react-native'
import { SelectProperty } from './select-property'
import { selectPropertyArgs, StatusRow } from './select-property-fixtures'

const meta = {
  title: 'Patterns/SelectProperty',
  component: SelectProperty,
  args: selectPropertyArgs,
  render: (args) => <StatusRow {...args} />,
} satisfies Meta<typeof SelectProperty>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
