import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '@tc96/primitives/checkbox'
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldItem,
  FieldLabel,
} from '@tc96/primitives/field'
import { Input } from '@tc96/primitives/input'
import { Radio, RadioGroup } from '@tc96/primitives/radio-group'
import { Textarea } from '@tc96/primitives/textarea'
import {
  ComposedField,
  CreateAccountForm,
  ValidityField,
  withFieldWidth,
} from './field-fixtures.tsx'

const meta = {
  title: 'Primitives/Field/Layouts',
  component: Field,
  decorators: [withFieldWidth],
  tags: ['!autodocs'],
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

/** An asterisk after the label text, hidden from assistive technology; choose it when the control is required and the form says so visually. */
export const RequiredMarkerAfterLabel: Story = {
  render: (args) => <ComposedField {...args} required />,
}

/** Label and control with no help text between them and the error; choose it when the label says enough. */
export const WithoutDescription: Story = {
  render: () => (
    <Field>
      <FieldLabel>Name</FieldLabel>
      <Input placeholder="Enter your name" type="text" />
    </Field>
  ),
}

/** A multi-line `Textarea` as the control, with a description below; choose it for free-form text longer than a line. */
export const TextareaAsControl: Story = {
  render: () => (
    <Field>
      <FieldLabel>Notes</FieldLabel>
      <Textarea placeholder="Enter your notes" />
      <FieldDescription>Visible on your profile.</FieldDescription>
    </Field>
  ),
}

/** The checkbox inside the label, so the whole row is the click target; choose it for a single yes or no option. */
export const CheckboxInLabel: Story = {
  render: () => (
    <Field>
      <FieldLabel>
        <Checkbox />
        Accept terms
      </FieldLabel>
    </Field>
  ),
}

/** One `FieldItem` per option inside a group, each label bound to its own radio; choose it when the options can be disabled one by one. */
export const ItemsInGroup: Story = {
  render: () => (
    <Field name="size">
      <span className="font-medium text-sm" id="field-radio-items-label">
        Size
      </span>
      <RadioGroup
        aria-labelledby="field-radio-items-label"
        defaultValue="small"
      >
        {['small', 'medium', 'large'].map((size) => (
          <FieldItem key={size}>
            <FieldLabel>
              <Radio value={size} />
              {size[0]?.toUpperCase()}
              {size.slice(1)}
            </FieldLabel>
          </FieldItem>
        ))}
      </RadioGroup>
    </Field>
  ),
}

/** The bare `FieldControl` in place of `Input`; choose it for a native type that `Input` does not style, such as a range. */
export const BareControl: Story = {
  render: () => (
    <Field>
      <FieldLabel>Volume</FieldLabel>
      <FieldControl className="w-full" defaultValue={50} type="range" />
      <FieldDescription>Drag to set the level.</FieldDescription>
    </Field>
  ),
}

/** A line under the control that reads the field's validity; choose it for feedback that is not an error. */
export const ValidityBelowControl: Story = {
  render: () => <ValidityField />,
}

/** Several fields in a form with their required markers, descriptions and a submit button; choose it as the reference for a whole form. */
export const InForm: Story = {
  render: () => <CreateAccountForm />,
}
