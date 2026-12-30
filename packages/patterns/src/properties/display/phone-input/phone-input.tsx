'use client'

import {
  CaretDownIcon,
  GlobeIcon,
  MagnifyingGlassIcon,
} from '@phosphor-icons/react'
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxSeparator,
  ComboboxTrigger,
  useComboboxFilter,
} from '@tc96/primitives/combobox'
import { FieldPrimitive } from '@tc96/primitives/field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@tc96/primitives/input-group'
import type React from 'react'
import type { ComponentRef } from 'react'
import { useCallback, useMemo, useReducer, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import PhoneNumberInput from 'react-phone-number-input/input-max'
import {
  defaultPropertyLabels,
  type PhoneInputLabels,
  resolvePropertyLabels,
} from '../../shared/property-labels'
import { propertySelectItemClassName } from '../../shared/property-select-shell'
import {
  buildPhoneCountries,
  findPhoneCountry,
  type PhoneCountry,
  type PhoneCountryCode,
  type PhoneCountryNames,
} from './countries'
import {
  defaultPhoneCountry,
  nationalDigits,
  phoneNumberCountry,
} from './phone-number'
import { usePatternTexts } from '../../../locale/use-pattern-texts'
import { useLocaleTag } from '@tc96/primitives/lib/locale'

export interface PhoneInputProps {
  /** The number, in E.164. */
  value: string | null
  onValueChange: (value: string | null) => void
  /** Names the number field. */
  ariaLabel?: string
  className?: string
  /** Country used while the number names none. */
  defaultCountry?: PhoneCountryCode
  countryNames?: PhoneCountryNames
  disabled?: boolean
  /** Marks the number field `aria-invalid`. */
  invalid?: boolean
  labels?: Partial<PhoneInputLabels>
  name?: string
  placeholder?: string
  /** Blocks both the number and the country. */
  readOnly?: boolean
  required?: boolean
  sortLocale?: string
  onBlur?: React.FocusEventHandler<HTMLInputElement>
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>
}

export function PhoneInput({
  ariaLabel,
  className,
  countryNames,
  defaultCountry = defaultPhoneCountry,
  disabled = false,
  invalid = false,
  labels: labelOverrides,
  name,
  onBlur,
  onKeyDown,
  onValueChange,
  placeholder,
  readOnly = false,
  required = false,
  sortLocale: sortLocaleProp,
  value,
}: Readonly<PhoneInputProps>) {
  const texts = usePatternTexts('properties', defaultPropertyLabels)
  const sortLocale = useLocaleTag(sortLocaleProp)
  const fieldRef = useRef<ComponentRef<typeof InputGroup>>(null)
  const labels = resolvePropertyLabels(texts.phoneInput, labelOverrides)
  const [chosenCountry, setChosenCountry] =
    useState<PhoneCountryCode>(defaultCountry)

  const countries = useMemo(
    () => buildPhoneCountries(countryNames, sortLocale),
    [countryNames, sortLocale],
  )
  const country = findPhoneCountry(
    countries,
    phoneNumberCountry(value) ?? chosenCountry,
  )

  const filter = useComboboxFilter({ sensitivity: 'base' })
  const matchesQuery = useCallback(
    (item: PhoneCountry, query: string) => {
      const digits = query.replace(/\D/g, '')
      return (
        filter.contains(item.name, query) ||
        (digits !== '' && item.callingCode.startsWith(digits))
      )
    },
    [filter],
  )

  const [, renderNow] = useReducer((count: number) => count + 1, 0)
  // react-phone-number-input reports the number from an effect, and swaps two
  // numbers without end when the next key renders together with the number of
  // the key before: the value has to render before the browser gives that key.
  const changeNumber = (next: string | undefined) => {
    onValueChange(next ?? null)
    queueMicrotask(() => flushSync(renderNow))
  }

  const selectCountry = (next: PhoneCountry | null) => {
    if (!next || next.code === country.code) return
    setChosenCountry(next.code)
    const digits = nationalDigits(value)
    onValueChange(digits === '' ? null : `+${next.callingCode}${digits}`)
  }

  return (
    <InputGroup className={className} data-slot="phone-input" ref={fieldRef}>
      <FieldPrimitive.Root render={<span className="contents" />}>
        <InputGroupAddon align="inline-start">
          <Combobox
            filter={matchesQuery}
            items={countries}
            itemToStringLabel={(item: PhoneCountry) => item.name}
            onValueChange={selectCountry}
            value={country}
          >
            <ComboboxTrigger
              aria-label={`${labels.country}: ${country.name}`}
              className="flex cursor-pointer items-center gap-1.5 rounded-md px-1 py-0.5 outline-none transition-colors hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/24 disabled:cursor-default disabled:hover:bg-transparent"
              disabled={disabled || readOnly}
            >
              <PhoneCountryFlag country={country} />
              <span className="text-base text-muted-foreground tabular-nums sm:text-sm">
                +{country.callingCode}
              </span>
              <CaretDownIcon aria-hidden="true" className="size-4 opacity-80" />
            </ComboboxTrigger>
            <ComboboxPopup
              align="start"
              anchor={fieldRef}
              aria-label={labels.countryList}
              className="w-max"
            >
              <ComboboxInput
                aria-label={labels.countrySearch}
                className="border-transparent! bg-transparent! shadow-none before:hidden has-focus-visible:ring-0"
                placeholder={labels.countrySearch}
                showTrigger={false}
                startAddon={<MagnifyingGlassIcon aria-hidden="true" />}
              />
              <ComboboxSeparator className="mx-0 my-0" />
              <ComboboxEmpty>{labels.countryEmpty}</ComboboxEmpty>
              <ComboboxList aria-label={labels.countryList}>
                {(item: PhoneCountry) => (
                  <ComboboxItem
                    className={propertySelectItemClassName}
                    key={item.code}
                    value={item}
                  >
                    <span className="flex w-full min-w-0 items-center gap-2">
                      <PhoneCountryFlag country={item} />
                      <span className="min-w-0 truncate">{item.name}</span>
                      <span className="ms-auto shrink-0 text-muted-foreground tabular-nums">
                        +{item.callingCode}
                      </span>
                    </span>
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxPopup>
          </Combobox>
          <span aria-hidden="true" className="h-4 w-px bg-input" />
        </InputGroupAddon>
      </FieldPrimitive.Root>
      <PhoneNumberInput
        aria-invalid={invalid || undefined}
        aria-label={ariaLabel}
        autoComplete="tel"
        country={country.code}
        disabled={disabled}
        inputComponent={PhoneNumberField}
        name={name}
        onBlur={onBlur}
        onChange={changeNumber}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        readOnly={readOnly}
        required={required}
        value={value ?? undefined}
      />
    </InputGroup>
  )
}

function PhoneNumberField({ ref, ...props }: React.ComponentProps<'input'>) {
  return <InputGroupInput ref={ref} {...props} />
}

function PhoneCountryFlag({ country }: Readonly<{ country: PhoneCountry }>) {
  const Flag = country.flag

  return (
    <span
      aria-hidden="true"
      className="block w-5 shrink-0 overflow-hidden rounded-xs [&>svg]:block [&>svg]:h-auto [&>svg]:w-full"
    >
      {Flag ? <Flag title={country.name} /> : <GlobeIcon aria-hidden="true" />}
    </span>
  )
}
