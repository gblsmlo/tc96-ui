'use client'

import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { type ReactNode, useId } from 'react'

/** A question with a few answers side by side, one of them picked. */
export function ChoiceGroup<Value extends string>({
  autoFocus = false,
  label,
  onValueChange,
  options,
  value,
}: Readonly<{
  /** When true, the picked answer takes the focus on mount. */
  autoFocus?: boolean
  label: string
  onValueChange: (value: Value) => void
  options: readonly Readonly<{ icon?: ReactNode; id: Value; label: string }>[]
  value: Value | null
}>) {
  const labelId = useId()
  return (
    <div className="grid gap-2">
      <p className="font-medium text-sm" id={labelId}>
        {label}
      </p>
      <ToggleGroup
        aria-labelledby={labelId}
        className="flex-wrap gap-2"
        onValueChange={([picked]) => {
          const option = options.find(({ id }) => id === picked)
          if (option) onValueChange(option.id)
        }}
        size="lg"
        value={value === null ? [] : [value]}
      >
        {options.map((option) => (
          <ToggleGroupItem
            autoFocus={autoFocus && option.id === value}
            className="border-input data-pressed:border-primary [&_svg]:text-primary"
            key={option.id}
            value={option.id}
          >
            {option.icon}
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}
