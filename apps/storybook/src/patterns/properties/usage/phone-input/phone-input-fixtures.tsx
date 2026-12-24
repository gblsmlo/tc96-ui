import { type ArgTypes, type Decorator } from '@storybook/react-vite'
import {
  PhoneInput,
  type PhoneInputProps,
} from '@tc96/patterns/properties/display/phone-input/phone-input'
import { useState } from 'react'
import { ptBRPhoneCountries, ptBRPropertyLabels } from '../../properties-labels'

const phoneInputCountries = ['BR', 'PT', 'US'] as const

export interface PhoneInputControls {
  ariaLabel: string
  defaultCountry: (typeof phoneInputCountries)[number]
  disabled: boolean
  invalid: boolean
  labelsCountry: string
  labelsCountryEmpty: string
  labelsCountryList: string
  labelsCountrySearch: string
  placeholder: string
  readOnly: boolean
  value: string
}

export const phoneInputArgs: PhoneInputControls = {
  ariaLabel: 'Telefone',
  defaultCountry: 'BR',
  disabled: false,
  invalid: false,
  labelsCountry: ptBRPropertyLabels.phoneInput.country,
  labelsCountryEmpty: ptBRPropertyLabels.phoneInput.countryEmpty,
  labelsCountryList: ptBRPropertyLabels.phoneInput.countryList,
  labelsCountrySearch: ptBRPropertyLabels.phoneInput.countrySearch,
  placeholder: '',
  readOnly: false,
  value: '+5511987654321',
}

export const phoneInputArgTypes: Partial<ArgTypes<PhoneInputControls>> = {
  ariaLabel: {
    control: 'text',
    description: 'The `ariaLabel` of `PhoneInput`: names the number field.',
  },
  defaultCountry: {
    control: 'inline-radio',
    description:
      'The `defaultCountry` of `PhoneInput`: the country while the number names none; acts when `value` is empty or national.',
    options: phoneInputCountries,
  },
  disabled: {
    control: 'boolean',
    description: 'The `disabled` of `PhoneInput`.',
  },
  invalid: {
    control: 'boolean',
    description:
      'The `invalid` of `PhoneInput`: marks the number field `aria-invalid`.',
  },
  labelsCountry: {
    control: 'text',
    description:
      '`labels.country` of `PhoneInput`: names the country trigger, before `: <country>`.',
  },
  labelsCountryEmpty: {
    control: 'text',
    description:
      '`labels.countryEmpty` of `PhoneInput`, shown in the list when no country matches the search.',
  },
  labelsCountryList: {
    control: 'text',
    description:
      '`labels.countryList` of `PhoneInput`: names the country list.',
  },
  labelsCountrySearch: {
    control: 'text',
    description:
      '`labels.countrySearch` of `PhoneInput`: names the search field of the list and is its placeholder.',
  },
  placeholder: {
    control: 'text',
    description:
      'The `placeholder` of `PhoneInput`, shown in the empty number field; empty passes nothing.',
  },
  readOnly: {
    control: 'boolean',
    description:
      'The `readOnly` of `PhoneInput`: the number cannot be typed and the country cannot be changed.',
  },
  value: {
    control: 'text',
    description:
      'The initial `value` of `PhoneInput`, in E.164 (`+5511987654321`); empty passes `null`. Typing replaces it.',
  },
}

type StatefulPhoneInputProps = Omit<PhoneInputProps, 'onValueChange'> & {
  onValueChange?: PhoneInputProps['onValueChange']
}

export function StatefulPhoneInput({
  onValueChange,
  value: initialValue,
  ...props
}: Readonly<StatefulPhoneInputProps>) {
  const [value, setValue] = useState(initialValue)

  return (
    <PhoneInput
      {...ptBRPhoneCountries}
      {...props}
      onValueChange={(next) => {
        setValue(next)
        onValueChange?.(next)
      }}
      value={value}
      labels={{ ...ptBRPropertyLabels.phoneInput, ...props.labels }}
    />
  )
}

export const ComposedPhoneInput = ({
  labelsCountry,
  labelsCountryEmpty,
  labelsCountryList,
  labelsCountrySearch,
  placeholder,
  value,
  ...props
}: Readonly<PhoneInputControls>) => (
  <StatefulPhoneInput
    {...props}
    key={`${value}-${props.defaultCountry}`}
    labels={{
      country: labelsCountry,
      countryEmpty: labelsCountryEmpty,
      countryList: labelsCountryList,
      countrySearch: labelsCountrySearch,
    }}
    placeholder={placeholder || undefined}
    value={value || null}
  />
)

export const PhoneInputCanvas: Decorator = (Story) => (
  <div className="flex min-h-96 w-full max-w-sm items-start p-4">
    <Story />
  </div>
)
