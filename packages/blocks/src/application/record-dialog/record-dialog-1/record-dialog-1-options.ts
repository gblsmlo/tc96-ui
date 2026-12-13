import { BriefcaseIcon, CircleIcon, CoffeeIcon } from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import type { PropertyOption } from '@tc96/patterns/properties/core'
import type { RecordDialog1Labels } from './types'

export function createRecordDialog1TypeOptions(
  labels: RecordDialog1Labels,
): readonly PropertyOption[] {
  return [
    {
      icon: propertyIcons.meeting,
      label: labels.typeMeeting,
      tone: 'neutral',
      value: 'meeting',
    },
    {
      icon: propertyIcons.video,
      label: labels.typeVideo,
      tone: 'neutral',
      value: 'video',
    },
    {
      icon: propertyIcons.phone,
      label: labels.typeCall,
      tone: 'neutral',
      value: 'call',
    },
  ]
}

export function createRecordDialog1CalendarOptions(
  labels: RecordDialog1Labels,
): readonly PropertyOption[] {
  return [
    {
      icon: CircleIcon,
      label: labels.calendarAppointments,
      tone: 'danger',
      value: 'appointments',
    },
    {
      icon: CircleIcon,
      label: labels.calendarSales,
      tone: 'info',
      value: 'sales',
    },
    {
      icon: CircleIcon,
      label: labels.calendarPersonal,
      tone: 'success',
      value: 'personal',
    },
  ]
}

export function createRecordDialog1AvailabilityOptions(
  labels: RecordDialog1Labels,
): readonly PropertyOption[] {
  return [
    {
      icon: BriefcaseIcon,
      label: labels.availabilityBusy,
      tone: 'neutral',
      value: 'busy',
    },
    {
      icon: CoffeeIcon,
      label: labels.availabilityFree,
      tone: 'neutral',
      value: 'free',
    },
  ]
}

export function createRecordDialog1RecurrenceOptions(
  labels: RecordDialog1Labels['schedule'],
): readonly PropertyOption[] {
  return [
    { label: labels.daily ?? 'Daily', value: 'daily' },
    { label: labels.weekdays ?? 'Weekdays', value: 'weekdays' },
    { label: labels.weekly ?? 'Weekly', value: 'weekly' },
    { label: labels.monthly ?? 'Monthly', value: 'monthly' },
    { label: labels.yearly ?? 'Yearly', value: 'yearly' },
  ]
}

export function createRecordDialog1ReminderOptions(
  labels: RecordDialog1Labels['schedule'],
): readonly PropertyOption[] {
  return [
    { label: labels.tenMinutesBefore ?? '10 minutes before', value: '10' },
    { label: labels.thirtyMinutesBefore ?? '30 minutes before', value: '30' },
    { label: labels.oneHourBefore ?? '1 hour before', value: '60' },
    { label: labels.oneDayBefore ?? '1 day before', value: '1440' },
  ]
}
