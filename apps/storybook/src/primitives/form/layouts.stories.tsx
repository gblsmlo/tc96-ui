import { Form } from '@tc96/primitives/form'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ButtonBesideFieldForm,
  EmailForm,
  FormColumn,
  FormInDialog,
  StackedFieldsForm,
} from './form-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Form/Layouts',
  component: Form,
  tags: ['!autodocs'],
  decorators: [FormColumn],
  args: { onFormSubmit: fn() },
  render: (args) => <EmailForm {...args} />,
})

/** When the form asks for more than one value. */
export const StackedFields = meta.story({
  render: (args) => <StackedFieldsForm {...args} />,
})

/** When a single field and its action fit on one line, such as a newsletter sign-up. */
export const ButtonBesideTheField = meta.story({
  render: (args) => <ButtonBesideFieldForm {...args} />,
})

/** When the form edits something without leaving the page. */
export const InsideDialog = meta.story({
  render: (args) => <FormInDialog {...args} />,
})
