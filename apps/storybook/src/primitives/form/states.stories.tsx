import { Form } from '@tc96/primitives/form'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { FormColumn, ServerErrorForm, takenError } from './form-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Form/States',
  component: Form,
  tags: ['!autodocs'],
  decorators: [FormColumn],
  args: { onFormSubmit: fn() },
  render: (args) => <ServerErrorForm {...args} />,
})

/** The server rejected a value; the user reads why and changes it. */
export const ServerError = meta.story({
  args: { errors: { email: takenError } },
})
