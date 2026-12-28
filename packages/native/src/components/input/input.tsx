import type { InputContractProps, InputSize } from '@tc96/core/contracts/input'
import { cn } from '@tc96/utils'
import { cva } from 'class-variance-authority'
import * as React from 'react'
import { TextInput, type TextInputProps } from 'react-native'
import { useFieldControl } from '../../internal/field-context'
import { touchInset } from '../../internal/touch-inset'

export const inputVariants = cva(
  // `text-base` would also set a line height, which moves the text off center in a text input on iOS.
  'w-full rounded-lg border bg-background py-0 text-[16px] text-foreground shadow-(shadow:--input-shadow) dark:bg-input/32',
  {
    defaultVariants: { invalid: false, size: 'default' },
    variants: {
      invalid: {
        false: 'border-input focus:border-ring',
        true: 'border-destructive/36 focus:border-destructive/64',
      },
      size: {
        default: 'h-9 px-3',
        lg: 'h-10 px-3',
        sm: 'h-8 px-2.5',
      } satisfies Record<InputSize, string>,
    },
  },
)

const heights: Record<InputSize, number> = { default: 36, lg: 40, sm: 32 }

export interface InputProps
  extends
    InputContractProps,
    Omit<
      TextInputProps,
      'defaultValue' | 'editable' | 'placeholder' | 'value'
    > {
  className?: string
  /** Draws the border of a wrong value. React Native has no invalid state for screen readers, so show the reason as text too. */
  invalid?: boolean
  ref?: React.Ref<TextInputInstance>
}

type TextInputInstance = React.ComponentRef<typeof TextInput>

/**
 * A single-line text field. Inside a `Field` it takes its name, its hint and the disabled and invalid states from it; elsewhere, name it with `aria-label`.
 * `onChangeText` receives the typed value.
 */
export function Input({
  accessibilityState,
  className,
  disabled: ownDisabled,
  invalid: ownInvalid,
  ref,
  size = 'default',
  ...props
}: InputProps): React.ReactElement {
  const input = React.useRef<TextInputInstance>(null)
  React.useImperativeHandle(ref, () => input.current as TextInputInstance)
  const field = useFieldControl(() => input.current?.focus(), ownDisabled)
  const { disabled } = field
  const invalid = ownInvalid ?? field.invalid

  return (
    <TextInput
      accessibilityHint={field.hint}
      accessibilityState={{ ...accessibilityState, disabled }}
      aria-label={field.label}
      className={cn(
        inputVariants({ invalid, size }),
        disabled && 'opacity-64 shadow-none',
        className,
      )}
      hitSlop={touchInset(heights[size])}
      placeholderTextColorClassName="accent-muted-foreground/72"
      {...props}
      editable={!disabled}
      ref={input}
    />
  )
}
