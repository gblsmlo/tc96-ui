import type { Meta, StoryObj } from '@storybook/react-vite'
import { Form } from '@tc96/primitives/form'
import { fn } from 'storybook/test'
import { FormColumn, ServerErrorForm, takenError } from './form-fixtures.tsx'

const meta = {
  title: 'Primitives/Form/States',
  component: Form,
  tags: ['!autodocs'],
  args: { onFormSubmit: fn() },
  decorators: [FormColumn],
  render: (args) => <ServerErrorForm {...args} />,
} satisfies Meta<typeof Form>

export default meta

type Story = StoryObj<typeof meta>

/** The server rejected a value; the user reads why and changes it. */
export const ServerError: Story = { args: { errors: { email: takenError } } }
