import type {
  SettingsPreference4AmountFormat,
  SettingsPreference4Currency,
  SettingsPreference4DateFormat,
  SettingsPreference4WeekStart,
} from '@tc96/blocks/settings/settings-preference/settings-preference-4'

export interface SettingsPreference4Values {
  amountFormat: SettingsPreference4AmountFormat
  currency: string
  dateFormat: SettingsPreference4DateFormat
  monthStartDay: number
  weekStart: SettingsPreference4WeekStart
}

export interface SettingsPreference4Data {
  currencies: SettingsPreference4Currency[]
  sampleDay: string
  values: SettingsPreference4Values
}

/** What Helena set for the money of the family, on 28 December 2026. */
export const settingsPreference4Data: SettingsPreference4Data = {
  currencies: [
    { label: 'Real brasileiro', value: 'BRL' },
    { label: 'Dólar americano', value: 'USD' },
    { label: 'Euro', value: 'EUR' },
    { label: 'Peso argentino', value: 'ARS' },
  ],
  sampleDay: '2026-12-28',
  values: {
    amountFormat: 'dot-comma',
    currency: 'BRL',
    dateFormat: 'dateNumeric',
    monthStartDay: 5,
    weekStart: 'sunday',
  },
}
