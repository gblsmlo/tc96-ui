'use client'

import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import type { PropertyOption } from '../../shared/property-catalog'

export interface SelectChoicesProps {
  ariaLabel: string
  options: readonly PropertyOption[]
  value: string | null
  /** Pressing the chosen option again clears it. */
  allowEmpty?: boolean
  onValueChange?: (value: string | null) => void
}

/** The options of a select as buttons side by side, one of them pressed; without `onValueChange` they are disabled. */
export function SelectChoices({
  allowEmpty = false,
  ariaLabel,
  onValueChange,
  options,
  value,
}: Readonly<SelectChoicesProps>) {
  return (
    <ToggleGroup
      aria-label={ariaLabel}
      className="flex-wrap gap-2"
      disabled={!onValueChange}
      onValueChange={([picked]) => {
        if (picked !== undefined || allowEmpty) onValueChange?.(picked ?? null)
      }}
      value={value === null ? [] : [value]}
    >
      {options.map(({ icon: Icon, label, value: option }) => (
        <ToggleGroupItem
          className="border-input data-pressed:border-primary [&_svg]:text-primary"
          key={option}
          value={option}
        >
          {Icon ? <Icon aria-hidden /> : null}
          {label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
