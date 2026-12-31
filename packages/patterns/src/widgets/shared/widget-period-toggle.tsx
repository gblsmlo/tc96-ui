'use client'

import {
  SegmentedControl,
  SegmentedControlItem,
} from '@tc96/primitives/segmented-control'
import { TogglePrimitive } from '@tc96/primitives/toggle'
import { ToggleGroupPrimitive } from '@tc96/primitives/toggle-group'
import type { ReactElement } from 'react'
import type { WidgetPeriodOption } from '../types'
import { usePatternTexts } from '../../locale/use-pattern-texts'
import { defaultWidgetTexts } from '../lib/texts'

/** Props of `WidgetPeriodToggle`. */
export interface WidgetPeriodToggleProps<TPeriod extends string = string> {
  /** Accessible name of the group. Defaults to `Period`. */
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

/** Segmented control that picks one period for a widget. */
export function WidgetPeriodToggle<TPeriod extends string = string>({
  'aria-label': ariaLabelProp,
  className,
  onValueChange,
  options,
  value,
}: Readonly<WidgetPeriodToggleProps<TPeriod>>): ReactElement {
  const texts = usePatternTexts('widgets', defaultWidgetTexts)
  const ariaLabel = ariaLabelProp ?? texts.period
  return (
    <ToggleGroupPrimitive
      aria-label={ariaLabel}
      className={className}
      data-slot="widget-period-toggle"
      onValueChange={(next) => {
        const [period] = next as TPeriod[]
        if (period) onValueChange?.(period)
      }}
      render={<SegmentedControl />}
      value={value === undefined ? [] : [value]}
    >
      {options.map((option) => (
        <TogglePrimitive
          key={option.value}
          render={<SegmentedControlItem />}
          value={option.value}
        >
          {option.label}
        </TogglePrimitive>
      ))}
    </ToggleGroupPrimitive>
  )
}
