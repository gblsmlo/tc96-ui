import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@tc96/primitives/dialog'
import { Field, FieldError, FieldLabel } from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Input } from '@tc96/primitives/input'
import {
  clearFormMocks,
  emailError,
  formArgs,
  SeveralFieldsForm,
  withFormWidth,
} from './form-fixtures.tsx'

const meta = {
  title: 'Primitives/Form/Layouts',
  component: Form,
  args: formArgs,
  beforeEach: clearFormMocks,
  decorators: [withFormWidth],
  tags: ['!autodocs'],
} satisfies Meta<typeof Form>

export default meta

type Story = StoryObj<typeof meta>

/** Fields one below the other, with the submit button last; choose it for any form with more than one field. */
export const StackedFields: Story = {
  render: (args) => <SeveralFieldsForm {...args} />,
}

/** One field and its submit button on the same row, with the label hidden visually; choose it for a single short input such as a search or a subscribe box. */
export const Inline: Story = {
  render: (args) => (
    <Form className="flex-row items-start gap-2" {...args}>
      <Field className="flex-1" name="email">
        <FieldLabel className="sr-only">Email</FieldLabel>
        <Input placeholder="you@example.com" required type="email" />
        <FieldError>{emailError}</FieldError>
      </Field>
      <Button type="submit">Submit</Button>
    </Form>
  ),
}

/** The form inside a dialog: fields in the panel, actions in the footer. Choose it for a change that does not need its own page. */
export const InDialog: Story = {
  parameters: { docs: { story: { height: '420px', inline: false } } },
  render: (args) => (
    <Dialog defaultOpen>
      <DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Title</DialogTitle>
          <DialogDescription>Describe what the form changes.</DialogDescription>
        </DialogHeader>
        <Form className="contents" {...args}>
          <DialogPanel>
            <Field name="email">
              <FieldLabel>Email</FieldLabel>
              <Input placeholder="you@example.com" required type="email" />
              <FieldError>{emailError}</FieldError>
            </Field>
          </DialogPanel>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>
              Cancel
            </DialogClose>
            <Button type="submit">Submit</Button>
          </DialogFooter>
        </Form>
      </DialogPopup>
    </Dialog>
  ),
}
