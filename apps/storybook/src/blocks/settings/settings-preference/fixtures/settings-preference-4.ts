import { addCalendarDays } from '@tc96/core/helpers/calendar-date'

export const moneyPreferences = {
  amountFormat: 'dot-comma',
  currency: 'BRL',
} as const

export const calendarPreferences = {
  dateFormat: 'dateNumeric',
  monthStartDay: '5',
  weekStart: 'sunday',
} as const

export const currencies = [
  { label: 'Real brasileiro', value: 'BRL' },
  { label: 'Dólar americano', value: 'USD' },
  { label: 'Euro', value: 'EUR' },
  { label: 'Peso argentino', value: 'ARS' },
] as const

export const amountFormats = [
  { label: '1.234.567,89', value: 'dot-comma' },
  { label: '1,234,567.89', value: 'comma-dot' },
  { label: '1\u00A0234\u00A0567,89', value: 'space-comma' },
] as const

export const amountSamples = {
  'dot-comma': {
    BRL: { large: 'R$\u00A01.234.567,89', small: 'R$\u00A0150,00' },
    USD: { large: 'US$\u00A01.234.567,89', small: 'US$\u00A0150,00' },
    EUR: { large: '€\u00A01.234.567,89', small: '€\u00A0150,00' },
    ARS: { large: 'ARS\u00A01.234.567,89', small: 'ARS\u00A0150,00' },
  },
  'comma-dot': {
    BRL: { large: 'R$\u00A01,234,567.89', small: 'R$\u00A0150.00' },
    USD: { large: 'US$\u00A01,234,567.89', small: 'US$\u00A0150.00' },
    EUR: { large: '€\u00A01,234,567.89', small: '€\u00A0150.00' },
    ARS: { large: 'ARS\u00A01,234,567.89', small: 'ARS\u00A0150.00' },
  },
  'space-comma': {
    BRL: { large: 'R$\u00A01\u00A0234\u00A0567,89', small: 'R$\u00A0150,00' },
    USD: { large: 'US$\u00A01\u00A0234\u00A0567,89', small: 'US$\u00A0150,00' },
    EUR: { large: '€\u00A01\u00A0234\u00A0567,89', small: '€\u00A0150,00' },
    ARS: { large: 'ARS\u00A01\u00A0234\u00A0567,89', small: 'ARS\u00A0150,00' },
  },
}

export const today = { day: 28, month: 12, year: 2026 }

export const financialMonths = Array.from({ length: 28 }, (_, index) => ({
  end: addCalendarDays({ day: index + 1, month: 1, year: 2027 }, -1),
  start: { day: index + 1, month: 12, year: 2026 },
}))

export const weeks = {
  monday: {
    end: { day: 3, month: 1, year: 2027 },
    start: { day: 28, month: 12, year: 2026 },
  },
  sunday: {
    end: { day: 2, month: 1, year: 2027 },
    start: { day: 27, month: 12, year: 2026 },
  },
}

export const weekStarts = ['sunday', 'monday'] as const

export const dateFormats = ['dateNumeric', 'date', 'dateLong'] as const
