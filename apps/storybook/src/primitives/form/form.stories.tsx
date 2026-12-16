import type { Meta, StoryObj } from '@storybook/react-vite'
import { Form } from '@tc96/primitives/form'
import { fn } from 'storybook/test'
import { EmailForm, FormColumn } from './form-fixtures.tsx'

const meta = {
  title: 'Primitives/Form',
  component: Form,
  tags: ['autodocs'],
  args: { onFormSubmit: fn() },
  decorators: [FormColumn],
  render: (args) => <EmailForm {...args} />,
} satisfies Meta<typeof Form>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
