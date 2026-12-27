import type { Meta, StoryObj } from '@storybook/react-native'
import { Field } from './field'
import { NameField } from './field-fixtures'

const meta = {
  title: 'Primitives/Field/States',
  component: Field,
  render: (args) => <NameField {...args} />,
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

/** The value cannot change now; the label and the control show it. */
export const Disabled: Story = { args: { disabled: true } }

/** The value is wrong; the person reads the error and corrects it. */
export const Invalid: Story = { args: { invalid: true } }
