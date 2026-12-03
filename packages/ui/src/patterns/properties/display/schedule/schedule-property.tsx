'use client'

import type { DayPickerLocale } from '@daypicker/react'
import { RepeatIcon } from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import { Popover, PopoverTrigger } from '@tc96/ui/popover'
import { cn } from '@tc96/utils'
import { useState } from 'react'
import type { PropertyCalendarProps } from '../../shared/property-calendar-popover'
import type { PropertyOption } from '../../shared/property-catalog'
import {
  defaultPropertyLabels,
  resolvePropertyLabels,
  type SchedulePropertyLabels,
} from '../../shared/property-labels'
import {
  PropertySurface,
  type PropertyVariant,
} from '../../shared/property-surface'
import { SchedulePopup } from './schedule-popup'
import {
  SchedulePopupFrame,
  type SchedulePropertyDropdownPlacement,
} from './schedule-popup-frame'
import type { ScheduleFooterLayout } from './schedule-section'
import type { ScheduleTimeControl } from './schedule-time-section'
import {
  formatScheduleProperty,
  type ScheduleValue,
  scheduleRecurrenceLabel,
  scheduleRecurrenceOptions,
  scheduleReminderOptions,
  startOfLocalDay,
} from './schedule-value'

/** Props of `ScheduleProperty`. */
export interface SchedulePropertyProps {
  /** Accessible name; the trigger reads `<ariaLabel>: <summary>`. */
  ariaLabel: string
  /** The schedule: a local day, `HH:mm` times, a recurrence and reminders. */
  value: ScheduleValue
  /** DayPicker locale object for the calendar grid, which does not accept a tag. */
  calendarLocale?: DayPickerLocale
  /** Props passed to the calendar, spread after the display's own; use `calendarProps.disabled` to block days. */
  calendarProps?: PropertyCalendarProps
  /** Classes added to the trigger. */
  className?: string
  /** Hides the time section so only a day can be picked. */
  dateOnly?: boolean
  /** Text shown instead of the formatted schedule; it also names the trigger. The popup still reads and edits the whole `value`. */
  displayLabel?: string
  /** Moves the popup against its trigger; `{ side: 'none' }` keeps it below the trigger instead of flipping to the side. */
  dropdownPlacement?: SchedulePropertyDropdownPlacement
  /** `rows` lists the sections under the calendar and opens one at a time; `drill-in` replaces the popup with the section editor and a back button. */
  footerLayout?: ScheduleFooterLayout
  /** Overrides the texts, merged over `defaultPropertyLabels.schedule`; the default recurrence and reminder options are built from them. */
  labels?: Partial<SchedulePropertyLabels>
  /** BCP 47 tag used to format text; defaults to `en-US`. */
  locale?: string
  /** Shows the summary without opening the popup. */
  readOnly?: boolean
  /** Enables the repeat section without a day, for an anchor the pattern does not see. */
  recurrenceEnabled?: boolean
  /** Frequencies the user can repeat on; defaults to the built-in options. */
  recurrenceOptions?: readonly PropertyOption[]
  /** Reminders the user can add, ordered from the closest to the farthest; defaults to the built-in options. */
  reminderOptions?: readonly PropertyOption[]
  /** Enables the reminders section without a day, for an anchor the pattern does not see. */
  remindersEnabled?: boolean
  /** `select` picks times from a list of quarter hours; `input` uses a time field. */
  timeControl?: ScheduleTimeControl
  /** The current day, which feeds the presets, the initial month and the today marker. */
  today?: Date
  /** `badge` fills the surface; `plain` draws inline text with no fill. */
  variant?: PropertyVariant
  /** Called when the popup opens or closes. */
  onOpenChange?: (open: boolean) => void
  /** Called with the next schedule. */
  onValueChange?: (value: ScheduleValue) => void
}

function ScheduleSurfaceContent({
  label,
  repeats,
}: Readonly<{ label: string; repeats: boolean }>) {
  const ScheduleIcon = propertyIcons.schedule

  return (
    <>
      <ScheduleIcon aria-hidden className="size-4" data-slot="property-icon" />
      <span className="truncate">{label}</span>
      {repeats ? <RepeatIcon aria-hidden className="size-4" /> : null}
    </>
  )
}

/** A day with optional times, a recurrence and reminders, edited in one popup that opens a section at a time. Presets and calendar days close the popup unless a section is open. */
export function ScheduleProperty({
  ariaLabel,
  calendarLocale,
  calendarProps,
  className,
  dateOnly = false,
  displayLabel,
  dropdownPlacement,
  footerLayout,
  labels: labelOverrides,
  locale = 'en-US',
  onOpenChange,
  onValueChange,
  readOnly = false,
  recurrenceEnabled,
  recurrenceOptions: recurrenceOptionsProp,
  reminderOptions: reminderOptionsProp,
  remindersEnabled,
  timeControl = 'select',
  today = startOfLocalDay(new Date()),
  value,
  variant = 'badge',
}: Readonly<SchedulePropertyProps>) {
  const [open, setOpen] = useState(false)
  const labels = resolvePropertyLabels(
    defaultPropertyLabels.schedule,
    labelOverrides,
  )
  const recurrenceOptions =
    recurrenceOptionsProp ?? scheduleRecurrenceOptions(labels)
  const reminderOptions = reminderOptionsProp ?? scheduleReminderOptions(labels)
  const label =
    displayLabel ?? formatScheduleProperty(value, labels.fallback, locale)
  const repeatLabel = scheduleRecurrenceLabel(
    value.frequency,
    recurrenceOptions,
  )
  const accessibleName = [`${ariaLabel}: ${label}`, repeatLabel]
    .filter(Boolean)
    .join(' · ')

  const changeOpen = (next: boolean) => {
    setOpen(next)
    onOpenChange?.(next)
  }

  if (readOnly || !onValueChange) {
    return (
      <PropertySurface
        aria-label={accessibleName}
        className={cn('max-w-full', className)}
        muted={!value.from}
        variant={variant}
      >
        <ScheduleSurfaceContent label={label} repeats={Boolean(repeatLabel)} />
      </PropertySurface>
    )
  }

  return (
    <Popover onOpenChange={changeOpen} open={open}>
      <PopoverTrigger
        aria-label={accessibleName}
        render={
          <PropertySurface
            className={cn('max-w-full', className)}
            muted={!value.from}
            render={<button type="button" />}
            variant={variant}
          />
        }
      >
        <ScheduleSurfaceContent label={label} repeats={Boolean(repeatLabel)} />
      </PopoverTrigger>
      <SchedulePopupFrame ariaLabel={ariaLabel} placement={dropdownPlacement}>
        <SchedulePopup
          calendarLocale={calendarLocale}
          calendarProps={calendarProps}
          dateOnly={dateOnly}
          footerLayout={footerLayout}
          labels={labels}
          locale={locale}
          onChange={onValueChange}
          onDone={() => changeOpen(false)}
          recurrenceEnabled={recurrenceEnabled}
          recurrenceOptions={recurrenceOptions}
          reminderOptions={reminderOptions}
          remindersEnabled={remindersEnabled}
          timeControl={timeControl}
          today={today}
          value={value}
        />
      </SchedulePopupFrame>
    </Popover>
  )
}
