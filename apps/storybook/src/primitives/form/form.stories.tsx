import type { Meta, StoryObj } from '@storybook/react-vite'
import { Form } from '@tc96/primitives/form'
import {
  clearFormMocks,
  EmailForm,
  formArgs,
  withFormWidth,
} from './form-fixtures.tsx'

const meta = {
  title: 'Primitives/Form',
  component: Form,
  args: formArgs,
  beforeEach: clearFormMocks,
  decorators: [withFormWidth],
} satisfies Meta<typeof Form>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => <EmailForm {...args} />,
}
