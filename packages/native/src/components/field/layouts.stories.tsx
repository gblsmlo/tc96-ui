import type { Meta, StoryObj } from '@storybook/react-native'
import { Field } from './field'
import { NameField, TermsField } from './field-fixtures'

const meta = {
  title: 'Primitives/Field/Layouts',
  component: Field,
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

/** When the label says all there is to know. */
export const WithoutDescription: Story = {
  render: (args) => <NameField {...args} description={false} />,
}

/** When the control is a checkbox: the whole row toggles it. */
export const CheckboxInLabel: Story = {
  render: (args) => <TermsField {...args} />,
}
