'use client'

import {
  calendarDateFromDate,
  calendarDateKey,
  calendarDateToDate,
  parseCalendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import {
  priorityAppearance,
  propertyIcons,
  statusAppearance,
  type VocabularyAppearance,
  type VocabularyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { DateProperty } from '../../display/date/date-property'
import { EmailProperty } from '../../display/email/email-property'
import { FilesProperty } from '../../display/files/files-property'
import { NumberProperty } from '../../display/number/number-property'
import { PeopleProperty } from '../../display/people/people-property'
import type { PersonPropertyOption } from '../../display/person/person-option-content'
import { PersonProperty } from '../../display/person/person-property'
import { PhoneProperty } from '../../display/phone/phone-property'
import { ScheduleProperty } from '../../display/schedule/schedule-property'
import {
  emptyScheduleValue,
  type ScheduleValue,
} from '../../display/schedule/schedule-value'
import { SelectChoices } from '../../display/select/select-choices'
import { SelectProperty } from '../../display/select/select-property'
import { TagsProperty } from '../../display/tags/tags-property'
import { TextProperty } from '../../display/text/text-property'
import { ToggleProperty } from '../../display/toggle/toggle-property'
import type {
  RecordProperty,
  RecordPropertyAppearance,
  RecordPropertyIconName,
  RecordPropertySchemaOption,
} from '../../lib/record-properties-schema'
import type { PropertyIcon } from '../../shared/property-catalog'
import type {
  DatePropertyLabels,
  EmailPropertyLabels,
  FilesPropertyLabels,
  PeoplePropertyLabels,
  PhonePropertyLabels,
  SchedulePropertyLabels,
  SelectPropertyLabels,
  TagsPropertyLabels,
  TextPropertyLabels,
} from '../../shared/property-labels'
import { defaultPropertyLabels } from '../../shared/property-labels'
import {
  PropertyCopyButton,
  type PropertyCopyText,
} from '../../shared/property-copy-button'
import type { PropertyVariant } from '../../shared/property-surface'
import { PropertyTrailing } from '../../shared/property-trailing'
import { usePatternTexts } from '../../../locale/use-pattern-texts'
import { useLocaleTag, useVocabulary } from '@tc96/primitives/lib/locale'

export type RecordPropertyIconMap = Readonly<
  Record<RecordPropertyIconName, PropertyIcon>
>

export type RecordPropertyRawValue =
  | boolean
  | number
  | string
  | null
  | readonly File[]
  | readonly string[]
  | ScheduleValue

export interface RecordPropertyDisplayLabels {
  date?: Partial<DatePropertyLabels>
  email?: Partial<EmailPropertyLabels>
  files?: Partial<FilesPropertyLabels>
  people?: Partial<PeoplePropertyLabels>
  phone?: Partial<PhonePropertyLabels>
  schedule?: Partial<SchedulePropertyLabels>
  select?: Partial<SelectPropertyLabels>
  tags?: Partial<TagsPropertyLabels>
  text?: Partial<TextPropertyLabels>
}

export interface RecordPropertyValueProps {
  property: RecordProperty
  value: RecordPropertyRawValue
  /** Called by the copy button of a `copyable` property for the text to copy, when the value on screen is not whole, such as a masked document; a promise is awaited, and `undefined` copies the value. */
  copyText?: PropertyCopyText
  icons?: RecordPropertyIconMap
  labels?: RecordPropertyDisplayLabels
  locale?: string
  options?: readonly PersonPropertyOption[]
  readOnly?: boolean
  /** Names the empty value after the property, when the property sets no `placeholder`: `true` writes it in English ("No status"), a string is the template, with `{property}` where the label goes. */
  showEmptyLabel?: boolean | string
  /** Draws the property's own `icon` inside the value of a select or date, for a layout with no icon beside the label. */
  showIcon?: boolean
  timeZone?: string
  /** The calendar day (`2026-06-19`) a `notAfterToday` date stops at; without it the calendar has no limit. */
  today?: string
  variant?: PropertyVariant
  /** Called with the searched text by the command that creates an option, under the list of a `searchable` select. */
  onCreate?: (search: string) => void
  onValueChange?: (value: RecordPropertyRawValue) => void
}

const appearanceTables: Readonly<
  Record<
    RecordPropertyAppearance['kind'],
    Readonly<Record<string, VocabularyAppearance>>
  >
> = {
  priority: priorityAppearance,
  status: statusAppearance,
}

function resolveIcon(
  name: RecordPropertyIconName | undefined,
  icons: RecordPropertyIconMap | undefined,
): PropertyIcon | undefined {
  if (name === undefined) return undefined
  if (icons && Object.hasOwn(icons, name)) return icons[name]
  return Object.hasOwn(propertyIcons, name)
    ? propertyIcons[name as keyof typeof propertyIcons]
    : undefined
}

function resolveAppearance(
  appearance: RecordPropertyAppearance | undefined,
): VocabularyAppearance | undefined {
  if (!appearance) return undefined
  const table = appearanceTables[appearance.kind]
  return Object.hasOwn(table, appearance.value)
    ? table[appearance.value]
    : undefined
}

function toOption(
  option: RecordPropertySchemaOption,
  icons: RecordPropertyIconMap | undefined,
): PersonPropertyOption {
  const appearance = resolveAppearance(option.appearance)
  return {
    exclusive: option.exclusive,
    fallback: option.fallback,
    icon: appearance?.icon ?? resolveIcon(option.icon, icons),
    imageUrl: option.imageUrl,
    label: option.label,
    supportingLabel: option.supportingLabel,
    tone: appearance?.tone,
    value: option.value,
    weight: appearance?.weight,
  }
}

function asString(value: RecordPropertyRawValue): string | null {
  return typeof value === 'string' ? value : null
}

function asList(value: RecordPropertyRawValue): readonly string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : []
}

function asFiles(value: RecordPropertyRawValue): readonly File[] {
  return Array.isArray(value)
    ? value.filter((item): item is File => typeof item === 'object')
    : []
}

function moneyLabelsOf(
  text: Partial<TextPropertyLabels> | undefined,
  placeholder: string | undefined,
): Partial<TextPropertyLabels> {
  const { fallback: _fallback, ...rest } = text ?? {}
  return placeholder ? { ...rest, fallback: placeholder } : rest
}

function asNumber(value: RecordPropertyRawValue): number | null {
  return typeof value === 'number' ? value : null
}

const calendarDayPattern = /^\d{4}-\d{2}-\d{2}$/

function serializeCalendarDay(date: Date) {
  return calendarDateKey(calendarDateFromDate(date))
}

function calendarDayLimit(today: string | undefined) {
  const day = today ? parseCalendarDateKey(today.slice(0, 10)) : null
  return day ? calendarDateToDate(day) : null
}

function asSchedule(value: RecordPropertyRawValue): ScheduleValue {
  return value !== null && typeof value === 'object' && 'allDay' in value
    ? value
    : emptyScheduleValue
}

const emptyLabelOf = (
  label: string,
  shown: boolean | string,
  locale: string | undefined,
  emptyValueLabels: VocabularyLabels['emptyValue'],
) => {
  if (typeof shown === 'string')
    return shown.replace('{property}', () => label.toLocaleLowerCase(locale))
  return shown ? emptyValueLabels.display(label) : undefined
}

export function RecordPropertyValue({
  copyText,
  icons,
  labels,
  locale: localeProp,
  onCreate,
  onValueChange,
  options: runtimeOptions,
  property,
  readOnly = false,
  showEmptyLabel = false,
  showIcon = false,
  timeZone,
  today,
  value,
  variant,
}: Readonly<RecordPropertyValueProps>) {
  const locale = useLocaleTag(localeProp)
  const texts = usePatternTexts('properties', defaultPropertyLabels)
  const { emptyValue: emptyValueLabels } = useVocabulary()
  const change =
    readOnly || property.readOnly || !onValueChange ? undefined : onValueChange
  const ariaLabel = property.label
  const icon = showIcon ? resolveIcon(property.icon, icons) : undefined
  const placeholder =
    property.placeholder ??
    emptyLabelOf(property.label, showEmptyLabel, locale, emptyValueLabels)

  if (property.kind === 'date') {
    const day = asString(value)
    const shownAsDay =
      property.calendarDay && day !== null && calendarDayPattern.test(day)
    const limit = property.notAfterToday ? calendarDayLimit(today) : null
    return (
      <DateProperty
        allowClear={property.allowClear}
        ariaLabel={ariaLabel}
        calendarProps={limit ? { disabled: { after: limit } } : undefined}
        icon={icon}
        labels={{
          ...labels?.date,
          ...(placeholder ? { fallback: placeholder } : {}),
        }}
        locale={locale}
        onValueChange={change}
        readOnly={!change}
        serializeDate={property.calendarDay ? serializeCalendarDay : undefined}
        timeZone={shownAsDay ? 'UTC' : timeZone}
        value={shownAsDay ? `${day}T12:00:00.000Z` : day}
        variant={variant}
      />
    )
  }

  if (property.kind === 'money' || property.kind === 'number') {
    return (
      <NumberProperty
        allowNegative={property.allowNegative}
        ariaLabel={ariaLabel}
        currency={
          property.kind === 'money' ? (property.currency ?? 'BRL') : undefined
        }
        labels={
          property.kind === 'money'
            ? moneyLabelsOf(labels?.text, property.placeholder)
            : {
                ...labels?.text,
                ...(placeholder ? { fallback: placeholder } : {}),
              }
        }
        locale={locale}
        onValueChange={change}
        value={asNumber(value)}
        variant={variant}
      />
    )
  }

  if (property.kind === 'email' || property.kind === 'phone') {
    const entry = asString(value)
    const entryNames = property.multiple ? undefined : { entries: [ariaLabel] }
    const shared = {
      ariaLabel,
      display: 'trigger',
      onValueChange: change
        ? (next: readonly string[]) =>
            change(property.multiple ? next : (next[0] ?? null))
        : undefined,
      placeholder,
      readOnly: !change,
      value: property.multiple ? asList(value) : entry ? [entry] : [],
      variant,
    } as const
    const display =
      property.kind === 'email' ? (
        <EmailProperty
          {...shared}
          labels={{ ...labels?.email, ...entryNames }}
        />
      ) : (
        <PhoneProperty
          {...shared}
          defaultCountry={property.defaultCountry}
          labels={{ ...labels?.phone, ...entryNames }}
        />
      )
    if (!property.copyable || !entry) return display
    return (
      <span className="group/property flex min-w-0 items-center">
        {display}
        <PropertyTrailing visibility={variant === 'badge' ? 'always' : 'hover'}>
          <PropertyCopyButton
            copyText={copyText}
            key={entry}
            label={labels?.text?.copy ?? texts.text.copy}
            text={entry}
          />
        </PropertyTrailing>
      </span>
    )
  }

  if (property.kind === 'toggle') {
    return (
      <ToggleProperty
        ariaLabel={ariaLabel}
        onValueChange={change}
        value={value === true}
      />
    )
  }

  if (property.kind === 'files') {
    return (
      <FilesProperty
        accept={property.accept}
        ariaLabel={ariaLabel}
        labels={labels?.files}
        onValueChange={change}
        value={asFiles(value)}
      />
    )
  }

  if (property.kind === 'schedule') {
    return (
      <ScheduleProperty
        ariaLabel={ariaLabel}
        icon={icon}
        labels={{
          ...labels?.schedule,
          ...(placeholder ? { fallback: placeholder } : {}),
        }}
        locale={locale}
        onValueChange={change}
        readOnly={!change}
        value={asSchedule(value)}
        variant={variant}
      />
    )
  }

  if (property.kind === 'text') {
    return (
      <TextProperty
        ariaLabel={ariaLabel}
        copyable={property.copyable}
        copyText={copyText}
        link={property.link}
        editing={asString(value) ? 'inline' : 'trigger'}
        labels={{
          ...labels?.text,
          ...(placeholder ? { fallback: placeholder } : {}),
        }}
        onCommit={change}
        value={asString(value)}
        variant={variant}
      />
    )
  }

  const options =
    runtimeOptions ??
    property.options?.map((option) => toOption(option, icons)) ??
    []

  switch (property.kind) {
    case 'select':
      if (property.display === 'choices')
        return (
          <SelectChoices
            allowEmpty={property.allowEmpty}
            ariaLabel={ariaLabel}
            onValueChange={change}
            options={options}
            value={asString(value)}
          />
        )
      return (
        <SelectProperty
          allowEmpty={property.allowEmpty}
          ariaLabel={ariaLabel}
          icon={resolveIcon(property.valueIcon, icons) ?? icon}
          labels={labels?.select}
          onCreate={onCreate}
          onValueChange={change}
          options={options}
          placeholder={placeholder}
          readOnly={!change}
          searchable={property.searchable}
          value={asString(value)}
          variant={variant}
        />
      )
    case 'person':
      return (
        <PersonProperty
          ariaLabel={ariaLabel}
          display={property.display}
          dropdownPlacement={{ align: 'start' }}
          onValueChange={change}
          options={options}
          placeholder={placeholder}
          readOnly={!change}
          value={asString(value)}
          variant={variant}
        />
      )
    case 'people':
      return (
        <PeopleProperty
          ariaLabel={ariaLabel}
          display={property.display}
          labels={labels?.people}
          onValueChange={change}
          options={options}
          placeholder={placeholder}
          readOnly={!change}
          value={asList(value)}
          variant={variant}
        />
      )
    case 'tags':
      return (
        <TagsProperty
          allowEmpty={property.allowEmpty}
          ariaLabel={ariaLabel}
          display={property.display}
          icon={resolveIcon(property.valueIcon, icons)}
          labels={labels?.tags}
          onValueChange={change}
          options={options}
          placeholder={placeholder}
          readOnly={!change}
          value={asList(value)}
          variant={variant}
        />
      )
  }
}
