import type { SelectPropertyContractProps } from '@tc96/core/contracts/select-property'
import { cn } from '@tc96/utils'
import type * as React from 'react'
import { View } from 'react-native'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '../../components/select'
import { Text } from '../../components/text'

export interface SelectPropertyOption {
  disabled?: boolean
  /** Drawn before the label, in the list and in the value. */
  icon?: React.ReactNode
  label: string
  value: string
}

export interface SelectPropertyProps extends SelectPropertyContractProps {
  className?: string
  /** Adds an option that clears the value, with this label. */
  emptyLabel?: string
  options: readonly SelectPropertyOption[]
}

/**
 * The value of a property, such as a status, that a press changes from a list. It goes in a `RecordGroupRow`.
 * `onValueChange` receives `null` when the value is cleared. With `readOnly`, or without `onValueChange`, it only shows the value.
 */
export function SelectProperty({
  ariaLabel,
  className,
  disabled,
  emptyLabel,
  onValueChange,
  options,
  placeholder,
  readOnly = false,
  value,
}: SelectPropertyProps): React.ReactElement {
  const chosen = options.find((option) => option.value === value)

  if (readOnly || !onValueChange)
    return (
      <View
        accessible
        aria-label={`${ariaLabel}: ${chosen?.label ?? placeholder ?? ''}`}
        className={cn('shrink flex-row items-center gap-1.5', className)}
      >
        {chosen?.icon}
        <Text
          className="shrink"
          foreground={chosen ? 'base' : 'muted'}
          size="sm"
        >
          {chosen?.label ?? placeholder}
        </Text>
      </View>
    )

  return (
    <Select
      disabled={disabled}
      items={options}
      onValueChange={(next) => {
        const changed = next === '' ? null : next
        if (changed !== value) onValueChange(changed)
      }}
      value={value}
    >
      <SelectTrigger
        aria-label={ariaLabel}
        className={cn(
          'w-auto shrink justify-start self-center rounded-md border-transparent bg-secondary shadow-none active:bg-secondary/80 dark:bg-secondary',
          className,
        )}
        size="sm"
      >
        {chosen?.icon}
        <SelectValue
          className="flex-initial"
          placeholder={placeholder}
          size="sm"
          weight="medium"
        />
      </SelectTrigger>
      <SelectPopup>
        {emptyLabel === undefined ? null : (
          <SelectItem value="">{emptyLabel}</SelectItem>
        )}
        {options.map((option) => (
          <SelectItem
            disabled={option.disabled}
            key={option.value}
            value={option.value}
          >
            {option.icon}
            {option.label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  )
}
