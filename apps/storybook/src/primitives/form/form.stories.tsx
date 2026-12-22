import { Form } from '@tc96/primitives/form'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { EmailForm, FormColumn } from './form-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Form',
  component: Form,
  tags: ['autodocs'],
  decorators: [FormColumn],
  args: { onFormSubmit: fn() },
  render: (args) => <EmailForm {...args} />,
})

export const Default = meta.story()
