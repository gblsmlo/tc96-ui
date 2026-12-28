import * as CheckboxPrimitive from '@rn-primitives/checkbox'
import type { CheckboxContractProps } from '@tc96/core/contracts/checkbox'
import { cn } from '@tc96/utils'
import * as React from 'react'
import { View } from 'react-native'
import { useFieldControl } from '../../internal/field-context'
import { touchInset } from '../../internal/touch-inset'

export interface CheckboxProps
  extends
    CheckboxContractProps,
    Omit<
      React.ComponentProps<typeof CheckboxPrimitive.Root>,
      | 'aria-checked'
      | 'asChild'
      | 'checked'
      | 'children'
      | 'disabled'
      | 'onCheckedChange'
    > {
  className?: string
  /** Draws the border of a rejected value. React Native has no invalid state for screen readers, so show the reason as text too. */
  invalid?: boolean
}

/**
 * A square toggle with a check, or a dash with `indeterminate`. Inside a `Field` it takes its name, its hint and the disabled and invalid states from it; elsewhere, name it with `aria-label`.
 * The area that answers a touch is at least 44 points, unless a parent clips it.
 * `indeterminate` stays on after a press: the caller turns it off.
 */
export function Checkbox({
  checked: controlled,
  className,
  defaultChecked = false,
  disabled: ownDisabled,
  indeterminate = false,
  invalid: ownInvalid,
  onCheckedChange,
  ...props
}: CheckboxProps): React.ReactElement {
  const [uncontrolled, setUncontrolled] = React.useState(defaultChecked)
  const checked = controlled ?? uncontrolled
  const change = (next: boolean) => {
    setUncontrolled(next)
    onCheckedChange?.(next)
  }
  const field = useFieldControl(() => change(!checked), ownDisabled)
  const { disabled } = field
  const invalid = ownInvalid ?? field.invalid
  const filled = checked && !indeterminate
  const state = indeterminate ? 'mixed' : checked

  return (
    <CheckboxPrimitive.Root
      accessibilityHint={field.hint}
      accessibilityState={{ checked: state, disabled }}
      aria-label={field.label}
      className={cn(
        'size-4.5 shrink-0 items-center justify-center rounded-[4px] border',
        filled
          ? 'border-primary bg-primary'
          : 'border-input bg-background shadow-(shadow:--input-shadow) dark:bg-input/32',
        invalid && 'border-destructive/36',
        disabled && 'opacity-64 shadow-none',
        className,
      )}
      hitSlop={touchInset(18)}
      {...props}
      aria-checked={state}
      checked={checked}
      disabled={disabled}
      onCheckedChange={change}
    >
      {indeterminate ? (
        <View className="h-0.5 w-2 rounded-full bg-foreground" />
      ) : (
        <CheckboxPrimitive.Indicator className="-mt-0.5 h-2.5 w-1.5 rotate-45 border-primary-foreground border-r-2 border-b-2" />
      )}
    </CheckboxPrimitive.Root>
  )
}
