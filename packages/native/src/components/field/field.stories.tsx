import type { Meta, StoryObj } from '@storybook/react-native'
import { Field } from './field'
import { NameField } from './field-fixtures'

const meta = {
  title: 'Primitives/Field',
  component: Field,
  render: (args) => <NameField {...args} />,
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
