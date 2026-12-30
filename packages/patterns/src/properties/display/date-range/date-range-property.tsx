'use client'

import type { DateRange, DayPickerLocale } from '@daypicker/react'
import { Calendar } from '@tc96/primitives/calendar'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { useState } from 'react'
import {
  PropertyCalendarPopover,
  type PropertyCalendarProps,
} from '../../shared/property-calendar-popover'
import type { PropertyPopoverDropdownPlacement } from '../../shared/property-catalog'
import {
  type DateRangePropertyLabels,
  defaultPropertyAriaLabels,
  defaultPropertyLabels,
  resolvePropertyLabels,
} from '../../shared/property-labels'
import type { PropertyVariant } from '../../shared/property-surface'
import { IconLabelProperty } from '../icon-label/icon-label-property'
import { formatDateRangeProperty } from './date-range-format'
import { usePatternTexts } from '../../../locale/use-pattern-texts'
import { useLocaleTag } from '@tc96/primitives/lib/locale'

export type { DateRange }

export interface DateRangePropertyProps {
  value: DateRange | undefined
  /** Adds the clear button under the calendar. */
  allowClear?: boolean
  /** Starts the accessible name of the trigger and names the popup. */
  ariaLabel?: string
  /** DayPicker locale object for the calendar grid, which does not accept a tag; follows `locale` by default. */
  calendarLocale?: DayPickerLocale
  calendarProps?: PropertyCalendarProps
  className?: string
  disabled?: boolean
  /** Replaces the formatted range. Ignored while neither end is set. */
  displayLabel?: string
  dropdownPlacement?: PropertyPopoverDropdownPlacement
  labels?: Partial<DateRangePropertyLabels>
  /** Formats the label. */
  locale?: string
  numberOfMonths?: number
  /** Renders the range with no trigger. */
  readOnly?: boolean
  variant?: PropertyVariant
  onValueChange?: (value: DateRange | undefined) => void
}

export function DateRangeProperty({
  allowClear = true,
  ariaLabel,
  calendarLocale,
  calendarProps,
  className,
  disabled = false,
  displayLabel,
  dropdownPlacement,
  labels: labelOverrides,
  locale: localeProp,
  numberOfMonths = 2,
  onValueChange,
  readOnly = false,
  value,
  variant = 'badge',
}: Readonly<DateRangePropertyProps>) {
  const texts = usePatternTexts('properties', defaultPropertyLabels)
  const names = usePatternTexts('propertyNames', defaultPropertyAriaLabels)
  const locale = useLocaleTag(localeProp)
  const [open, setOpen] = useState(false)
  const labels = resolvePropertyLabels(texts.dateRange, labelOverrides)
  const formatted = formatDateRangeProperty(
    value,
    labels.fallback,
    locale,
    labels,
  )
  const isEmpty = formatted === labels.fallback
  const label = isEmpty ? formatted : (displayLabel ?? formatted)

  if (readOnly || !onValueChange) {
    return (
      <IconLabelProperty
        className={className}
        icon={propertyIcons.dateRange}
        label={label}
        muted={isEmpty}
        variant={variant}
      />
    )
  }

  return (
    <PropertyCalendarPopover
      align="center"
      ariaLabel={ariaLabel ?? names.dateRange}
      className={className}
      clear={
        allowClear
          ? {
              label: labels.clear,
              onClear: () => {
                onValueChange(undefined)
                setOpen(false)
              },
            }
          : undefined
      }
      disabled={disabled}
      dropdownPlacement={dropdownPlacement}
      icon={propertyIcons.dateRange}
      label={label}
      muted={isEmpty}
      onOpenChange={setOpen}
      open={open}
      variant={variant}
    >
      <Calendar
        defaultMonth={value?.from}
        locale={calendarLocale}
        mode="range"
        numberOfMonths={numberOfMonths}
        selected={value}
        onSelect={onValueChange}
        {...calendarProps}
      />
    </PropertyCalendarPopover>
  )
}
