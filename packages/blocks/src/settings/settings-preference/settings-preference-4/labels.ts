import { defaultSettingsLoadLabels } from '../../shared/labels'
import type {
  SettingsPreference4DateFormat,
  SettingsPreference4Labels,
  SettingsPreference4WeekStart,
} from './types'

const dateFormatLabels: Record<SettingsPreference4DateFormat, string> = {
  date: 'Short month',
  dateLong: 'Full month',
  dateNumeric: 'Numbers only',
}

const weekStartLabels: Record<SettingsPreference4WeekStart, string> = {
  monday: 'Monday',
  sunday: 'Sunday',
}

export const defaultSettingsPreference4Labels: SettingsPreference4Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the money preferences',
  loading: 'Loading money preferences',
  amountFormat: 'Amount format',
  amountFormatSample: (sample) => `A large amount reads ${sample}`,
  calendarTitle: 'Calendar',
  currency: 'Currency',
  currencySample: (sample) => `Every amount is in it, as in ${sample}`,
  dateFormat: 'Date format',
  dateFormatOption: (format) => dateFormatLabels[format],
  dateFormatSample: (sample) => `A date reads ${sample}`,
  moneyTitle: 'Money',
  monthStartDay: 'Day the month starts',
  monthStartDayOption: (day) => `Day ${day}`,
  monthStartDaySample: (month, from, to) =>
    `${month} runs from ${from} to ${to}`,
  weekStart: 'First day of the week',
  weekStartOption: (weekStart) => weekStartLabels[weekStart],
  weekStartSample: (from, to) => `A week runs from ${from} to ${to}`,
}
