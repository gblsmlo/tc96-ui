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
import { FieldColumn, NameField } from './field-fixtures.tsx'

const meta = {
  title: 'Primitives/Field',
  component: Field,
  subcomponents: {
    FieldControl,
    FieldDescription,
    FieldError,
    FieldItem,
    FieldLabel,
    FieldValidity,
  },
  tags: ['autodocs'],
  decorators: [FieldColumn],
  render: (args) => <NameField {...args} />,
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
