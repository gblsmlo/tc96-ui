import type { Meta, StoryObj } from '@storybook/react-vite'
import { Form } from '@tc96/primitives/form'
import {
  clearFormMocks,
  formArgs,
  ServerErrorsForm,
  serverErrorsArgs,
  withFormWidth,
} from './form-fixtures.tsx'

const meta = {
  title: 'Primitives/Form/States',
  component: Form,
  args: formArgs,
  beforeEach: clearFormMocks,
  decorators: [withFormWidth],
  tags: ['!autodocs'],
} satisfies Meta<typeof Form>

export default meta

type Story = StoryObj<typeof meta>

/** Errors the server returned, shown on their fields; the user can edit the value to clear one and submit again. */
export const ServerErrors: Story = {
  args: serverErrorsArgs,
  render: (args) => <ServerErrorsForm {...args} />,
}
