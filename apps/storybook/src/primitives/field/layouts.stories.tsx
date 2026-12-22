import { Field } from '@tc96/primitives/field'
import preview from '../../../.storybook/preview'
import {
  EmailValidityField,
  FieldColumn,
  NameField,
  NotesField,
  SizeRadioField,
  TermsField,
  VolumeField,
} from './field-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Field/Layouts',
  component: Field,
  tags: ['!autodocs'],
  decorators: [FieldColumn],
  render: (args) => <NameField {...args} />,
})

/** When the label says enough and no help text is needed. */
export const WithoutDescription = meta.story({
  render: (args) => <NameField {...args} description={false} />,
})

/** When the answer takes more than one line. */
export const WithTextarea = meta.story({
  render: (args) => <NotesField {...args} />,
})

/** When the whole row should toggle a checkbox. */
export const CheckboxInLabel = meta.story({
  render: (args) => <TermsField {...args} />,
})

/** When one field holds a group of options, each with its own label. */
export const RadioItems = meta.story({
  render: (args) => <SizeRadioField {...args} />,
})

/** When the control is a native input that `Input` does not style, such as a range. */
export const WithFieldControl = meta.story({
  render: (args) => <VolumeField {...args} />,
})

/** When the field shows feedback of its own from the validity state. */
export const WithValidity = meta.story({
  render: (args) => <EmailValidityField {...args} />,
})
