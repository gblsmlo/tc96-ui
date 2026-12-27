import type { Meta, StoryObj } from '@storybook/react-native'
import { Checkbox } from './checkbox'
import { LabeledCheckbox } from './checkbox-fixtures'

const meta = {
  title: 'Primitives/Checkbox',
  component: Checkbox,
  render: (args) => <LabeledCheckbox {...args} />,
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
