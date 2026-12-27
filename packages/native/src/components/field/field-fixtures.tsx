import { Checkbox } from '../checkbox'
import { Input } from '../input'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  type FieldProps,
} from './field'

export const NameField = ({
  description = true,
  ...props
}: FieldProps & { description?: boolean }) => (
  <Field {...props}>
    <FieldLabel>Name</FieldLabel>
    <Input />
    {description ? (
      <FieldDescription>Visible on your profile.</FieldDescription>
    ) : null}
    <FieldError>Please enter your name.</FieldError>
  </Field>
)

export const TermsField = (props: FieldProps) => (
  <Field {...props}>
    <FieldLabel>
      <Checkbox />
      Accept terms
    </FieldLabel>
    <FieldError>Accept the terms to continue.</FieldError>
  </Field>
)
