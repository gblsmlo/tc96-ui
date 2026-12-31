import flags from 'react-phone-number-input/flags'
import type { Country } from 'react-phone-number-input/input-max'
import {
  getCountries,
  getCountryCallingCode,
} from 'react-phone-number-input/input-max'
import englishCountryNames from 'react-phone-number-input/locale/en.json'

export type PhoneCountryCode = Country

export interface PhoneCountry {
  callingCode: string
  code: PhoneCountryCode
  flag: NonNullable<(typeof flags)[Country]> | undefined
  name: string
}

export type PhoneCountryNames = Partial<Record<PhoneCountryCode, string>>

export const defaultPhoneCountrySortLocale = 'en-US'

export function buildPhoneCountries(
  names: PhoneCountryNames = {},
  sortLocale: string = defaultPhoneCountrySortLocale,
): readonly PhoneCountry[] {
  const byName = new Intl.Collator(sortLocale)
  const regions = new Intl.DisplayNames([sortLocale], {
    fallback: 'none',
    type: 'region',
  })
  const english = sortLocale.toLowerCase().startsWith('en')

  return getCountries()
    .map((code) => ({
      callingCode: getCountryCallingCode(code),
      code,
      flag: flags[code],
      name:
        names[code] ??
        (english ? undefined : regions.of(code)) ??
        englishCountryNames[code],
    }))
    .sort((first, second) => byName.compare(first.name, second.name))
}

export function findPhoneCountry(
  countries: readonly PhoneCountry[],
  code: PhoneCountryCode,
): PhoneCountry {
  const country = countries.find((entry) => entry.code === code) ?? countries[0]
  if (!country) throw new Error('No phone country available')
  return country
}
