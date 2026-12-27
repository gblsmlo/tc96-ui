import { cn } from '@tc96/utils'
import type * as React from 'react'
import { Pressable, View } from 'react-native'
import { Checkbox, type CheckboxProps } from '../../components/checkbox'
import { Text } from '../../components/text'
import { useFieldControl } from '../../internal/field-context'
import { useControlled } from '../../internal/use-controlled'

export interface CheckboxCardProps extends Pick<
  CheckboxProps,
  | 'checked'
  | 'className'
  | 'defaultChecked'
  | 'disabled'
  | 'indeterminate'
  | 'invalid'
  | 'onCheckedChange'
  | 'testID'
> {
  description?: string
  title: string
}

/** A bordered card that is one large checkbox, named by its title and its description. A checked card takes an accent background. */
export function CheckboxCard({
  checked: controlled,
  className,
  defaultChecked = false,
  description,
  disabled: ownDisabled,
  indeterminate = false,
  invalid,
  onCheckedChange,
  title,
  ...props
}: CheckboxCardProps): React.ReactElement {
  const [checked, change] = useControlled(
    controlled,
    defaultChecked,
    onCheckedChange,
  )
  const toggle = () => change(!checked)
  const field = useFieldControl(toggle)
  const disabled = ownDisabled ?? field.disabled

  return (
    <Pressable
      accessibilityHint={field.hint}
      accessibilityState={{
        checked: indeterminate ? 'mixed' : checked,
        disabled,
      }}
      className={cn(
        'min-h-11 w-full flex-row items-start gap-3 rounded-lg border border-border p-3 active:bg-muted/50',
        checked && 'bg-accent/50',
        disabled && 'opacity-64',
        className,
      )}
      role="checkbox"
      {...props}
      disabled={disabled}
      onPress={toggle}
    >
      <View aria-hidden className="pt-px" pointerEvents="none">
        <Checkbox
          checked={checked}
          disabled={false}
          indeterminate={indeterminate}
          invalid={invalid}
          onCheckedChange={toggle}
        />
      </View>
      <View className="flex-1 gap-1">
        <Text size="sm" weight="medium">
          {title}
        </Text>
        {description ? (
          <Text foreground="muted" size="xs">
            {description}
          </Text>
        ) : null}
      </View>
    </Pressable>
  )
}
