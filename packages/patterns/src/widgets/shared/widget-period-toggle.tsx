'use client'

import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import type { ReactElement } from 'react'
import type { WidgetPeriodOption } from '../types'

/** Props of `WidgetPeriodToggle`. */
export interface WidgetPeriodToggleProps<TPeriod extends string = string> {
  /** Accessible name of the group. Defaults to `Período`. */
  'aria-label'?: string
  /** Extra classes for the group. */
  className?: string
  /**
   * Called with the chosen period; not called when the active item is clicked
   * again.
   */
  onValueChange?: (period: TPeriod) => void
  /** Periods the user can choose from. */
  options: readonly WidgetPeriodOption<TPeriod>[]
  /** Active period; nothing is selected when omitted. */
  value?: TPeriod
}

/** Toggle group that picks one period for a widget. */
export function WidgetPeriodToggle<TPeriod extends string = string>({
  'aria-label': ariaLabel = 'Período',
  className,
  onValueChange,
  options,
  value,
}: Readonly<WidgetPeriodToggleProps<TPeriod>>): ReactElement {
  return (
    <ToggleGroup
      aria-label={ariaLabel}
      className={className}
      data-slot="widget-period-toggle"
      onValueChange={(next) => {
        const [period] = next as TPeriod[]
        if (period) onValueChange?.(period)
      }}
      size="default"
      value={value === undefined ? [] : [value]}
      variant="default"
    >
      {options.map((option) => (
        <ToggleGroupItem key={option.value} value={option.value}>
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
