import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
  FieldValidity,
} from '@tc96/primitives/field'
import { ComposedField, withFieldWidth } from './field-fixtures.tsx'

const meta = {
  title: 'Primitives/Field',
  component: Field,
  decorators: [withFieldWidth],
  subcomponents: {
    FieldControl,
    FieldDescription,
    FieldError,
    FieldItem,
    FieldLabel,
    FieldValidity,
  },
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => <ComposedField {...args} />,
}
