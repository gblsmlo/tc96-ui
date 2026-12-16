import type { Meta, StoryObj } from '@storybook/react-vite'
import { Form } from '@tc96/primitives/form'
import { fn } from 'storybook/test'
import {
  ButtonBesideFieldForm,
  EmailForm,
  FormColumn,
  FormInDialog,
  StackedFieldsForm,
} from './form-fixtures.tsx'

const meta = {
  title: 'Primitives/Form/Layouts',
  component: Form,
  tags: ['!autodocs'],
  args: { onFormSubmit: fn() },
  decorators: [FormColumn],
  render: (args) => <EmailForm {...args} />,
} satisfies Meta<typeof Form>

export default meta

type Story = StoryObj<typeof meta>

/** When the form asks for more than one value. */
export const StackedFields: Story = {
  render: (args) => <StackedFieldsForm {...args} />,
}

/** When a single field and its action fit on one line, such as a newsletter sign-up. */
export const ButtonBesideTheField: Story = {
  render: (args) => <ButtonBesideFieldForm {...args} />,
}

/** When the form edits something without leaving the page. */
export const InsideDialog: Story = {
  render: (args) => <FormInDialog {...args} />,
}
