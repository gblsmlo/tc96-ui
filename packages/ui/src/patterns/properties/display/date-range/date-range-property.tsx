'use client'

import type { DateRange, DayPickerLocale } from '@daypicker/react'
import { Calendar } from '@tc96/ui/calendar'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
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

export type { DateRange }

/** Props of `DateRangeProperty`. */
export interface DateRangePropertyProps {
  /** The selected range, or `undefined` when there is none. */
  value: DateRange | undefined
  /** Shows the clear button below the calendar. */
  allowClear?: boolean
  /** Accessible name. The trigger reads `<ariaLabel>: <value>` and a read-only value reads as an image with this name. */
  ariaLabel?: string
  /** DayPicker locale object for the calendar grid, which does not accept a tag. */
  calendarLocale?: DayPickerLocale
  /** Props passed to the calendar, spread after the display's own; `calendarProps.locale` wins. */
  calendarProps?: PropertyCalendarProps
  /** Classes added to the root element. */
  className?: string
  /** Disables the trigger so it does not open or change. */
  disabled?: boolean
  /** Text shown instead of the formatted range; it also names the trigger. */
  displayLabel?: string
  /** Moves the popup against its trigger; each field wins over the display's default. */
  dropdownPlacement?: PropertyPopoverDropdownPlacement
  /** Overrides the default texts, merged key by key over `defaultPropertyLabels`. */
  labels?: Partial<DateRangePropertyLabels>
  /** BCP 47 tag used to format text; defaults to `en-US`. */
  locale?: string
  /** How many months the calendar shows side by side. */
  numberOfMonths?: number
  /** Shows the value without letting it change. */
  readOnly?: boolean
  /** `badge` fills the surface; `plain` draws inline text with no fill. */
  variant?: PropertyVariant
  /** Called with the next range, or `undefined` when cleared. */
  onValueChange?: (value: DateRange | undefined) => void
}

/** A date range shown on a surface that opens a calendar. The popup stays open after the first click and only the clear button closes it. */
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
  locale = 'en-US',
  numberOfMonths = 2,
  onValueChange,
  readOnly = false,
  value,
  variant = 'badge',
}: Readonly<DateRangePropertyProps>) {
  const [open, setOpen] = useState(false)
  const labels = resolvePropertyLabels(
    defaultPropertyLabels.dateRange,
    labelOverrides,
  )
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
      ariaLabel={ariaLabel ?? defaultPropertyAriaLabels.dateRange}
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
