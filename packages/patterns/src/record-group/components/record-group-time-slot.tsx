'use client'

import type { DayPickerLocale } from '@daypicker/react'
import { Calendar } from '@tc96/primitives/calendar'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { Separator } from '@tc96/primitives/separator'
import { useState } from 'react'
import { ScheduleTimeSection } from '../../properties/display/schedule/schedule-time-section'
import { formatScheduleProperty } from '../../properties/display/schedule/schedule-value'
import { PropertyCalendarPopover } from '../../properties/shared/property-calendar-popover'
import {
  defaultPropertyLabels,
  resolvePropertyLabels,
  type SchedulePropertyLabels,
} from '../../properties/shared/property-labels'
import { PropertySurface } from '../../properties/shared/property-surface'
import type { RecordGroupScheduleValue } from '../lib/record-group-schema'
import { calendarLocaleOf } from '../../properties/lib/calendar-locale'
import { fromScheduleValue, toScheduleValue } from '../lib/schedule'

interface RecordGroupTimeSlotProps {
  readonly ariaLabel: string
  readonly calendarLocale?: DayPickerLocale
  readonly labels?: Partial<SchedulePropertyLabels>
  readonly locale?: string
  readonly onValueChange?: (value: RecordGroupScheduleValue | null) => void
  readonly value: RecordGroupScheduleValue | null
}

export function RecordGroupTimeSlot({
  ariaLabel,
  calendarLocale,
  labels: labelOverrides,
  locale = 'en-US',
  onValueChange,
  value,
}: RecordGroupTimeSlotProps) {
  const [open, setOpen] = useState(false)
  const labels = resolvePropertyLabels(
    defaultPropertyLabels.schedule,
    labelOverrides,
  )
  const schedule = toScheduleValue(value)
  const label = formatScheduleProperty(schedule, labels.fallback, locale)
  const Icon = propertyIcons.schedule

  if (!onValueChange) {
    return (
      <PropertySurface
        aria-label={`${ariaLabel}: ${label}`}
        className="max-w-full"
        data-slot="property-surface"
        muted={!value?.day}
        variant="plain"
      >
        <Icon aria-hidden className="size-4" data-slot="property-icon" />
        <span className="truncate">{label}</span>
      </PropertySurface>
    )
  }

  return (
    <PropertyCalendarPopover
      ariaLabel={ariaLabel}
      icon={Icon}
      label={label}
      muted={!value?.day}
      onOpenChange={setOpen}
      open={open}
      variant="plain"
    >
      <Calendar
        defaultMonth={schedule.from ?? undefined}
        locale={calendarLocale ?? calendarLocaleOf(locale)}
        mode="single"
        onSelect={(day) => {
          if (day) onValueChange(fromScheduleValue({ ...schedule, from: day }))
        }}
        selected={schedule.from ?? undefined}
      />
      <Separator className="mt-2" />
      <ScheduleTimeSection
        labels={labels}
        onChange={(next) => onValueChange(fromScheduleValue(next))}
        timeControl="select"
        value={schedule}
      />
    </PropertyCalendarPopover>
  )
}
