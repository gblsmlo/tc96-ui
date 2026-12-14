'use client'

import {
  emptyValueLabels,
  priorityAppearance,
  propertyIcons,
  statusAppearance,
  type VocabularyAppearance,
} from '@tc96/primitives/lib/vocabulary'
import { DateProperty } from '../../display/date/date-property'
import { PeopleProperty } from '../../display/people/people-property'
import type { PersonPropertyOption } from '../../display/person/person-option-content'
import { PersonProperty } from '../../display/person/person-property'
import { ScheduleProperty } from '../../display/schedule/schedule-property'
import {
  emptyScheduleValue,
  type ScheduleValue,
} from '../../display/schedule/schedule-value'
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
  SchedulePropertyLabels,
  SelectPropertyLabels,
  TagsPropertyLabels,
  TextPropertyLabels,
} from '../../shared/property-labels'
import type { PropertyVariant } from '../../shared/property-surface'

export type RecordPropertyIconMap = Readonly<
  Record<RecordPropertyIconName, PropertyIcon>
>

export type RecordPropertyRawValue =
  | string
  | null
  | readonly string[]
  | ScheduleValue

export interface RecordPropertyDisplayLabels {
  date?: Partial<DatePropertyLabels>
  people?: Partial<PeoplePropertyLabels>
  schedule?: Partial<SchedulePropertyLabels>
  select?: Partial<SelectPropertyLabels>
  tags?: Partial<TagsPropertyLabels>
  text?: Partial<TextPropertyLabels>
}

export interface RecordPropertyValueProps {
  property: RecordProperty
  value: RecordPropertyRawValue
  icons?: RecordPropertyIconMap
  labels?: RecordPropertyDisplayLabels
  locale?: string
  options?: readonly PersonPropertyOption[]
  readOnly?: boolean
  /** Names the empty value after the property, as the vocabulary's `emptyValueLabels` writes it ("Sem status"), when the property sets no `placeholder`. */
  showEmptyLabel?: boolean
  /** Draws the property's own `icon` inside the value of a select or date, for a layout with no icon beside the label. */
  showIcon?: boolean
  timeZone?: string
  variant?: PropertyVariant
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

function asSchedule(value: RecordPropertyRawValue): ScheduleValue {
  return value !== null && typeof value === 'object' && 'allDay' in value
    ? value
    : emptyScheduleValue
}

export function RecordPropertyValue({
  icons,
  labels,
  locale,
  onValueChange,
  options: runtimeOptions,
  property,
  readOnly = false,
  showEmptyLabel = false,
  showIcon = false,
  timeZone,
  value,
  variant,
}: Readonly<RecordPropertyValueProps>) {
  const change =
    readOnly || property.readOnly || !onValueChange ? undefined : onValueChange
  const ariaLabel = property.label
  const icon = showIcon ? resolveIcon(property.icon, icons) : undefined
  const placeholder =
    property.placeholder ??
    (showEmptyLabel ? emptyValueLabels.display(property.label) : undefined)

  if (property.kind === 'date') {
    return (
      <DateProperty
        allowClear={property.allowClear}
        ariaLabel={ariaLabel}
        icon={icon}
        labels={{
          ...labels?.date,
          ...(placeholder ? { fallback: placeholder } : {}),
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
      return (
        <SelectProperty
          allowEmpty={property.allowEmpty}
          ariaLabel={ariaLabel}
          icon={icon}
          labels={labels?.select}
          onValueChange={change}
          options={options}
          placeholder={placeholder}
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
          ariaLabel={ariaLabel}
          display={property.display}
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
