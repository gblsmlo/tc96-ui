'use client'

import {
  priorityAppearance,
  propertyIcons,
  statusAppearance,
  type VocabularyAppearance,
} from '@tc96/ui/lib/vocabulary'
import { DateProperty } from '../../display/date/date-property'
import { PeopleProperty } from '../../display/people/people-property'
import type { PersonPropertyOption } from '../../display/person/person-option-content'
import { PersonProperty } from '../../display/person/person-property'
import { SelectProperty } from '../../display/select/select-property'
import { TagsProperty } from '../../display/tags/tags-property'
import { TextProperty } from '../../display/text/text-property'
import type {
  RecordProperty,
  RecordPropertyAppearance,
  RecordPropertyIconName,
  RecordPropertySchemaOption,
} from '../../lib/record-properties-schema'
import type { PropertyIcon } from '../../shared/property-catalog'
import type {
  DatePropertyLabels,
  PeoplePropertyLabels,
  SelectPropertyLabels,
  TagsPropertyLabels,
  TextPropertyLabels,
} from '../../shared/property-labels'
import type { PropertyVariant } from '../../shared/property-surface'

export type RecordPropertyIconMap = Readonly<
  Record<RecordPropertyIconName, PropertyIcon>
>

export type RecordPropertyRawValue = string | null | readonly string[]

/** Texts of each display a schema property renders, keyed by display. */
export interface RecordPropertyDisplayLabels {
  date?: Partial<DatePropertyLabels>
  people?: Partial<PeoplePropertyLabels>
  select?: Partial<SelectPropertyLabels>
  tags?: Partial<TagsPropertyLabels>
  text?: Partial<TextPropertyLabels>
}

/** Props of `RecordPropertyValue`. */
export interface RecordPropertyValueProps {
  /** One property of a schema built with `defineRecordProperties`; its `kind` picks the display and its `label` names it. */
  property: RecordProperty
  /** The property's value: a list for `people` and `tags`, a string or `null` for the rest. */
  value: RecordPropertyRawValue
  /** Adds names to the icon names the vocabulary resolves (`propertyIcons`); a name without a match renders no icon. */
  icons?: RecordPropertyIconMap
  /** Overrides the texts of the display, by display. */
  labels?: RecordPropertyDisplayLabels
  /** BCP 47 locale of the date display. */
  locale?: string
  /** Options that come from the server; they win over the options of the schema. */
  options?: readonly PersonPropertyOption[]
  /** Renders the value read-only; so does the property's own `readOnly` or a missing `onValueChange`. */
  readOnly?: boolean
  /** IANA time zone of the date display; the viewer's zone by default. */
  timeZone?: string
  /** Draws the value as text (`plain`) or as a badge. */
  variant?: PropertyVariant
  /** Called with the next value of the property. */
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
  return Array.isArray(value) ? value : []
}

/** Renders the display of one schema property from its `kind`: `SelectProperty`, `PersonProperty`, `PeopleProperty`, `TagsProperty`, `DateProperty` or `TextProperty`, named by the property's label. Icon names and status or priority appearances resolve through `@tc96/ui/lib/vocabulary`. */
export function RecordPropertyValue({
  icons,
  labels,
  locale,
  onValueChange,
  options: runtimeOptions,
  property,
  readOnly = false,
  timeZone,
  value,
  variant,
}: Readonly<RecordPropertyValueProps>) {
  const change =
    readOnly || property.readOnly || !onValueChange ? undefined : onValueChange
  const ariaLabel = property.label

  if (property.kind === 'date') {
    return (
      <DateProperty
        allowClear={property.allowClear}
        ariaLabel={ariaLabel}
        labels={{
          ...labels?.date,
          ...(property.placeholder ? { fallback: property.placeholder } : {}),
        }}
        locale={locale}
        onValueChange={change}
        readOnly={!change}
        timeZone={timeZone}
        value={asString(value)}
        variant={variant}
      />
    )
  }

  if (property.kind === 'text') {
    return (
      <TextProperty
        ariaLabel={ariaLabel}
        copyable={property.copyable}
        labels={{
          ...labels?.text,
          ...(property.placeholder ? { fallback: property.placeholder } : {}),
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
      return (
        <SelectProperty
          allowEmpty={property.allowEmpty}
          ariaLabel={ariaLabel}
          labels={labels?.select}
          onValueChange={change}
          options={options}
          placeholder={property.placeholder}
          readOnly={!change}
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
          placeholder={property.placeholder}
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
          placeholder={property.placeholder}
          readOnly={!change}
          value={asList(value)}
          variant={variant}
        />
      )
    case 'tags':
      return (
        <TagsProperty
          ariaLabel={ariaLabel}
          display={property.display}
          labels={labels?.tags}
          onValueChange={change}
          options={options}
          placeholder={property.placeholder}
          readOnly={!change}
          value={asList(value)}
          variant={variant}
        />
      )
  }
}
