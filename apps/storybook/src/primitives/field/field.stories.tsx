import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
  FieldValidity,
} from '@tc96/primitives/field'
import preview from '../../../.storybook/preview'
import { FieldColumn, NameField } from './field-fixtures.tsx'

const meta = preview.meta({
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
})

export const Default = meta.story()
