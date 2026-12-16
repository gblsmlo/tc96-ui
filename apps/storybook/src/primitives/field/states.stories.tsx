import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field } from '@tc96/primitives/field'
import { FieldColumn, NameField } from './field-fixtures.tsx'

const meta = {
  title: 'Primitives/Field/States',
  component: Field,
  tags: ['!autodocs'],
  decorators: [FieldColumn],
  render: (args) => <NameField {...args} />,
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

/** The field is not available; the user cannot focus or change the control. */
export const Disabled: Story = { args: { disabled: true } }

/** The value is wrong; the user reads the error under the control and fixes it. */
export const Invalid: Story = { args: { invalid: true } }
