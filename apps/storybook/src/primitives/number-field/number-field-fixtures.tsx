import { Button } from '@tc96/primitives/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Label } from '@tc96/primitives/label'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  type NumberFieldProps,
  NumberFieldScrubArea,
} from '@tc96/primitives/number-field'
import { type ComponentType, useId } from 'react'

export type NumberFieldArgs = { label?: string }

export const numberFieldArgs = { defaultValue: 0, label: 'Quantity' }

export const numberFieldSizes = [
  'sm',
  'default',
  'lg',
] as const satisfies ReadonlyArray<NumberFieldProps['size']>

export const NumberFieldCanvas = (Story: ComponentType) => (
  <div className="w-56 max-w-full">
    <Story />
  </div>
)

type ComposedProps = NumberFieldProps & NumberFieldArgs

const Stepper = ({ label }: NumberFieldArgs) => (
  <NumberFieldGroup>
    <NumberFieldDecrement />
    <NumberFieldInput aria-label={label} />
    <NumberFieldIncrement />
  </NumberFieldGroup>
)

export const ComposedNumberField = ({ label, ...props }: ComposedProps) => (
  <NumberField key={props.defaultValue} {...props}>
    <Stepper label={label} />
  </NumberField>
)

export const ScrubbableNumberField = ({
  label = numberFieldArgs.label,
  ...props
}: ComposedProps) => (
  <NumberField {...props}>
    <NumberFieldScrubArea label={label} />
    <Stepper />
  </NumberField>
)

export const InputOnlyNumberField = ({ label, ...props }: ComposedProps) => (
  <NumberField {...props}>
    <NumberFieldGroup>
      <NumberFieldInput aria-label={label} />
    </NumberFieldGroup>
  </NumberField>
)

export const LabeledNumberField = ({ label, ...props }: ComposedProps) => {
  const id = useId()
  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor={id}>{label}</Label>
      <NumberField {...props} id={id}>
        <Stepper />
      </NumberField>
    </div>
  )
}

export const NumberFieldInField = ({ label, ...props }: ComposedProps) => (
  <Field name="quantity">
    <FieldLabel>{label}</FieldLabel>
    <NumberField {...props}>
      <Stepper />
    </NumberField>
    <FieldDescription>Between 1 and 100.</FieldDescription>
  </Field>
)

export const InvalidNumberField = ({ label, ...props }: ComposedProps) => {
  const errorId = useId()
  return (
    <div className="flex flex-col gap-2">
      <NumberField {...props}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput
            aria-describedby={errorId}
            aria-invalid
            aria-label={label}
          />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <p className="text-destructive-foreground text-sm" id={errorId}>
        Order at least 1.
      </p>
    </div>
  )
}

export type QuantityFormArgs = {
  onAdd?: (quantity: FormDataEntryValue | null) => void
}

export const QuantityForm = ({
  defaultValue: _defaultValue,
  label = numberFieldArgs.label,
  onAdd,
  ...props
}: ComposedProps & QuantityFormArgs) => (
  <Form
    className="flex w-full flex-col gap-4"
    onSubmit={(event) => {
      event.preventDefault()
      onAdd?.(new FormData(event.currentTarget).get('quantity'))
    }}
  >
    <Field name="quantity">
      <NumberField {...props} max={100} min={1} required>
        <NumberFieldScrubArea label={label} />
        <Stepper />
      </NumberField>
      <FieldError>Please enter a quantity from 1 to 100.</FieldError>
    </Field>
    <Button type="submit">Add to cart</Button>
  </Form>
)

export const NumberFieldBeforeNeighbour = (props: ComposedProps) => (
  <div className="flex flex-col items-start gap-3">
    <ComposedNumberField {...props} />
    <Button variant="outline">Next</Button>
  </div>
)

export const NumberFieldSizeColumn = ({ label, ...props }: ComposedProps) => (
  <div className="flex flex-col gap-3">
    {numberFieldSizes.map((size) => (
      <ComposedNumberField {...props} key={size} label={size} size={size} />
    ))}
  </div>
)

export const GuestsNumberField = ({
  label: _label,
  ...props
}: ComposedProps) => (
  <NumberField {...props}>
    <NumberFieldGroup>
      <NumberFieldDecrement aria-label="Remove one guest" />
      <NumberFieldInput aria-label="Guests" />
      <NumberFieldIncrement aria-label="Add one guest" />
    </NumberFieldGroup>
  </NumberField>
)
