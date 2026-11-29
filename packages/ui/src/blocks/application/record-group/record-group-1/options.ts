import type {
  PropertyOption,
  SchedulePropertyLabels,
} from '@tc96/ui/patterns/properties/core'

export const noRepeat = 'none'

export function recurrenceOptions(
  labels: SchedulePropertyLabels,
): readonly PropertyOption[] {
  return [
    { label: labels.noRepeat, value: noRepeat },
    { label: labels.daily, value: 'daily' },
    { label: labels.weekdays, value: 'weekdays' },
    { label: labels.weekly, value: 'weekly' },
    { label: labels.monthly, value: 'monthly' },
    { label: labels.yearly, value: 'yearly' },
  ]
}

export function reminderOptions(
  labels: SchedulePropertyLabels,
): readonly PropertyOption[] {
  return [
    { label: labels.tenMinutesBefore, value: '10' },
    { label: labels.thirtyMinutesBefore, value: '30' },
    { label: labels.oneHourBefore, value: '60' },
    { label: labels.oneDayBefore, value: '1440' },
  ]
}
