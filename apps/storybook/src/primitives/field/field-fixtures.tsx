import type { Decorator } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { Checkbox } from '@tc96/primitives/checkbox'
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
  FieldValidity,
} from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Input } from '@tc96/primitives/input'
import { Radio, RadioGroup } from '@tc96/primitives/radio-group'
import { Textarea } from '@tc96/primitives/textarea'
import type { ComponentProps } from 'react'

export const nameDescription = 'Visible on your profile.'
export const nameError = 'Please enter your name.'
export const subscribeError = 'Please enter a valid email.'

type FieldProps = ComponentProps<typeof Field>

export const NameField = ({
  description = true,
  ...props
}: FieldProps & { description?: boolean }) => (
  <Field {...props}>
    <FieldLabel>Name</FieldLabel>
    <Input type="text" />
    {description ? (
      <FieldDescription>{nameDescription}</FieldDescription>
    ) : null}
    <FieldError match={props.invalid ? true : undefined}>
      {nameError}
    </FieldError>
  </Field>
)

export const NotesField = (props: FieldProps) => (
  <Field {...props}>
    <FieldLabel>Notes</FieldLabel>
    <Textarea />
    <FieldDescription>{nameDescription}</FieldDescription>
  </Field>
)

export const TermsField = (props: FieldProps) => (
  <Field {...props}>
    <FieldLabel>
      <Checkbox />
      Accept terms
    </FieldLabel>
  </Field>
)

export const SizeRadioField = ({
  disabledOption,
  ...props
}: FieldProps & { disabledOption?: string }) => (
  <Field name="size" {...props}>
    <span className="font-medium text-sm" id="field-radio-items-label">
      Size
    </span>
    <RadioGroup aria-labelledby="field-radio-items-label" defaultValue="small">
      {['Small', 'Medium', 'Large'].map((size) => (
        <FieldItem disabled={size === disabledOption} key={size}>
          <FieldLabel>
            <Radio value={size.toLowerCase()} />
            {size}
          </FieldLabel>
        </FieldItem>
      ))}
    </RadioGroup>
  </Field>
)

export const VolumeField = (props: FieldProps) => (
  <Field {...props}>
    <FieldLabel>Volume</FieldLabel>
    <FieldControl className="w-full" defaultValue={50} type="range" />
    <FieldDescription>Drag to set the level.</FieldDescription>
  </Field>
)

export const EmailValidityField = (props: FieldProps) => (
  <Field validationMode="onChange" {...props}>
    <FieldLabel>Email</FieldLabel>
    <Input required type="email" />
    <FieldValidity>
      {({ validity }) => (
        <p className="text-muted-foreground text-xs">
          {validity.valid === null
            ? 'Not checked yet.'
            : validity.valid
              ? 'Looks good.'
              : 'Not a valid email yet.'}
        </p>
      )}
    </FieldValidity>
  </Field>
)

export const SubscribeForm = (props: FieldProps) => (
  <Form onSubmit={(event) => event.preventDefault()}>
    <Field name="email" {...props}>
      <FieldLabel>Email</FieldLabel>
      <Input required type="email" />
      <FieldDescription>Product updates, once a month.</FieldDescription>
      <FieldError>{subscribeError}</FieldError>
    </Field>
    <Button type="submit">Subscribe</Button>
  </Form>
)

export const ConstraintErrorsForm = (props: FieldProps) => (
  <Form onSubmit={(event) => event.preventDefault()}>
    <Field name="email" {...props}>
      <FieldLabel>Email</FieldLabel>
      <Input required type="email" />
      <FieldError match="valueMissing">Enter an email.</FieldError>
      <FieldError match="typeMismatch">Enter a valid email address.</FieldError>
    </Field>
    <Button type="submit">Save</Button>
  </Form>
)

export const FieldColumn: Decorator = (Story) => (
  <div className="w-80 max-w-full">
    <Story />
  </div>
)
