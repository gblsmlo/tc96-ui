import type { SwitchContractProps } from '@tc96/core/contracts/switch'
import { cn } from '@tc96/utils'
import type * as React from 'react'
import {
  Switch as NativeSwitch,
  Pressable,
  type SwitchProps as NativeSwitchProps,
} from 'react-native'
import { useFieldControl } from '../../internal/field-context'
import { touchInset } from '../../internal/touch-inset'
import { useControlled } from '../../internal/use-controlled'

export interface SwitchProps
  extends
    SwitchContractProps,
    Pick<
      NativeSwitchProps,
      'accessibilityHint' | 'aria-label' | 'nativeID' | 'testID'
    > {
  className?: string
}

/**
 * The on and off control of the platform, in the colors of the theme, for a setting that changes at once.
 * Inside a `Field` it takes its name, its hint and the disabled state from it; elsewhere, name it with `aria-label`.
 */
export function Switch({
  checked: controlled,
  className,
  defaultChecked = false,
  disabled: ownDisabled,
  onCheckedChange,
  ...props
}: SwitchProps): React.ReactElement {
  const [checked, change] = useControlled(
    controlled,
    defaultChecked,
    onCheckedChange,
  )
  const toggle = () => change(!checked)
  const field = useFieldControl(toggle, ownDisabled)
  const { disabled } = field

  return (
    // The platform switch ignores `hitSlop`, so the view around it takes the presses near its edge.
    <Pressable
      accessible={false}
      className={cn(
        'shrink-0 self-start',
        disabled && 'android:opacity-64',
        className,
      )}
      disabled={disabled}
      hitSlop={touchInset(28)}
      onPress={toggle}
    >
      <NativeSwitch
        accessibilityHint={field.hint}
        aria-label={field.label}
        ios_backgroundColorClassName="accent-switch-track"
        thumbColorClassName="accent-background"
        trackColorOffClassName="accent-switch-track"
        trackColorOnClassName="accent-primary"
        {...props}
        disabled={disabled}
        onValueChange={change}
        value={checked}
      />
    </Pressable>
  )
}
