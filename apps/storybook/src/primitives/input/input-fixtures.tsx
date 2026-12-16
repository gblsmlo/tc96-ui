import type { Decorator } from '@storybook/react-vite'
import { Field, FieldError, FieldLabel } from '@tc96/primitives/field'
import { Input, type InputProps } from '@tc96/primitives/input'

export const inputLabel = 'Email'
export const inputError = 'Enter a valid email.'

export const inputSizes = [
  'sm',
  'default',
  'lg',
] as const satisfies ReadonlyArray<NonNullable<InputProps['size']>>

export const inputTypes = ['text', 'search', 'file'] as const

export type LabeledInputProps = InputProps & { error?: string }

export const LabeledInput = ({ error, ...props }: LabeledInputProps) => (
  <Field invalid={Boolean(error)}>
    <FieldLabel>{inputLabel}</FieldLabel>
    <Input {...props} />
    {error ? <FieldError match>{error}</FieldError> : null}
  </Field>
)

export const InputSizeColumn = (props: InputProps) => (
  <>
    {inputSizes.map((size) => (
      <Field key={size}>
        <FieldLabel>{size}</FieldLabel>
        <Input {...props} size={size} />
      </Field>
    ))}
  </>
)

export const InputBeforeNeighbour = (props: InputProps) => (
  <>
    <LabeledInput {...props} />
    <button type="button">Next</button>
  </>
)

export const InputColumn: Decorator = (Story) => (
  <div className="flex w-64 flex-col gap-3">
    <Story />
  </div>
)
