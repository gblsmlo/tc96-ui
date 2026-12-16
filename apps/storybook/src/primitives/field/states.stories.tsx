import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field } from '@tc96/primitives/field'
import {
  ComposedField,
  disabledArgs,
  invalidArgs,
  withFieldWidth,
} from './field-fixtures.tsx'

const meta = {
  title: 'Primitives/Field/States',
  component: Field,
  decorators: [withFieldWidth],
  render: (args) => <ComposedField {...args} />,
  tags: ['!autodocs'],
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

/** The label fades and the control cannot be focused or edited. Say why next to the field when the reason is not obvious. */
export const Disabled: Story = { args: disabledArgs }

/** The error shows under the control and describes it. The user can still edit the value to fix it. */
export const Invalid: Story = { args: invalidArgs }
