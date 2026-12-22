import { Button } from '@tc96/primitives/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import {
  OTPField,
  OTPFieldInput,
  type OTPFieldProps,
  OTPFieldSeparator,
} from '@tc96/primitives/otp-field'
import type { ComponentType } from 'react'

export const otpFieldArgs = { length: 6 }

export const otpFieldSizes = ['default', 'lg'] as const satisfies ReadonlyArray<
  OTPFieldProps['size']
>

export const OTPFieldCanvas = (Story: ComponentType) => (
  <div className="w-96 max-w-full">
    <Story />
  </div>
)

type ComposedProps = Omit<OTPFieldProps, 'children'> & {
  invalid?: boolean
  label?: string
  separator?: boolean
  labelHidden?: boolean
  description?: string
}

const slots = (length: number, from: number, to: number) =>
  Array.from({ length: to - from }, (_, offset) => {
    const index = from + offset
    return (
      <OTPFieldInput
        aria-label={
          index === 0 ? undefined : `Character ${index + 1} of ${length}`
        }
        key={`slot-${index}`}
      />
    )
  })

export const ComposedOTPField = ({
  description,
  invalid,
  label = 'Verification code',
  labelHidden,
  separator,
  ...props
}: ComposedProps) => {
  const half = Math.ceil(props.length / 2)
  return (
    <Field invalid={invalid}>
      <FieldLabel className={labelHidden ? 'sr-only' : undefined}>
        {label}
      </FieldLabel>
      <OTPField key={props.defaultValue} {...props}>
        {slots(props.length, 0, half)}
        {separator ? <OTPFieldSeparator /> : null}
        {slots(props.length, half, props.length)}
      </OTPField>
      {description ? <FieldDescription>{description}</FieldDescription> : null}
      {invalid ? <FieldError match>That code is incorrect.</FieldError> : null}
    </Field>
  )
}

export const RecoveryCodeField = (props: ComposedProps) => (
  <ComposedOTPField
    {...props}
    label="Recovery code"
    length={8}
    normalizeValue={(value) => value.toUpperCase()}
    separator
    validationType="alphanumeric"
  />
)

export type VerifyFormArgs = { onVerify?: (code: string) => void }

export const VerifyForm = ({
  onVerify,
  ...props
}: ComposedProps & VerifyFormArgs) => (
  <Form
    className="flex w-full flex-col gap-4"
    onSubmit={(event) => {
      event.preventDefault()
      onVerify?.(String(new FormData(event.currentTarget).get('code') ?? ''))
    }}
  >
    <Field name="code">
      <FieldLabel>Verification code</FieldLabel>
      <OTPField {...props} autoSubmit>
        {slots(props.length, 0, props.length)}
      </OTPField>
    </Field>
    <Button type="submit">Verify</Button>
  </Form>
)

export const OTPFieldBeforeNeighbour = (props: ComposedProps) => (
  <div className="flex flex-col items-start gap-3">
    <ComposedOTPField {...props} />
    <Button variant="outline">Next</Button>
  </div>
)

export const ValidationTypeColumn = (props: ComposedProps) => (
  <div className="flex flex-col gap-4">
    <ComposedOTPField {...props} label="Numeric code" />
    <ComposedOTPField
      {...props}
      label="Alphanumeric code"
      validationType="alphanumeric"
    />
    <ComposedOTPField {...props} label="Free code" validationType="none" />
  </div>
)

export const OTPFieldSizeColumn = (props: ComposedProps) => (
  <div className="flex flex-col gap-4">
    {otpFieldSizes.map((size) => (
      <ComposedOTPField {...props} key={size} label={size} size={size} />
    ))}
  </div>
)
