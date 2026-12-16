import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field } from '@tc96/primitives/field'
import {
  EmailValidityField,
  FieldColumn,
  NameField,
  NotesField,
  SizeRadioField,
  TermsField,
  VolumeField,
} from './field-fixtures.tsx'

const meta = {
  title: 'Primitives/Field/Layouts',
  component: Field,
  tags: ['!autodocs'],
  decorators: [FieldColumn],
  render: (args) => <NameField {...args} />,
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

/** When the label says enough and no help text is needed. */
export const WithoutDescription: Story = {
  render: (args) => <NameField {...args} description={false} />,
}

/** When the answer takes more than one line. */
export const WithTextarea: Story = {
  render: (args) => <NotesField {...args} />,
}

/** When the whole row should toggle a checkbox. */
export const CheckboxInLabel: Story = {
  render: (args) => <TermsField {...args} />,
}

/** When one field holds a group of options, each with its own label. */
export const RadioItems: Story = {
  render: (args) => <SizeRadioField {...args} />,
}

/** When the control is a native input that `Input` does not style, such as a range. */
export const WithFieldControl: Story = {
  render: (args) => <VolumeField {...args} />,
}

/** When the field shows feedback of its own from the validity state. */
export const WithValidity: Story = {
  render: (args) => <EmailValidityField {...args} />,
}
