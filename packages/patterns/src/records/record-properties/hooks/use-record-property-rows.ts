import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { type ReactNode, useMemo } from 'react'
import type {
  RecordPropertyIconMap,
  RecordPropertyRawValue,
} from '../../../properties/composition/record-property-value/record-property-value'
import {
  defaultRecordPropertiesValue,
  type PropertyIcon,
  type RecordPropertiesDefinition,
  type RecordPropertiesValue,
  type RecordProperty,
  type RecordPropertyIdOf,
} from '../../../properties/core'
import type { PersonPropertyOption } from '../../../properties/display/person/person-property'
import { isRecordPropertyFilled } from '../../../properties/lib/record-property-rules'
import type {
  RecordPropertiesLabels,
  RecordPropertiesProps,
  RecordPropertiesRenderContext,
} from '../core'
import { defaultRecordPropertiesLabels } from '../lib/labels'
import { usePatternTexts } from '../../../locale/use-pattern-texts'

type ById<T> = Readonly<Record<string, T | undefined>>

export interface RecordPropertyRow {
  custom: ((context: RecordPropertiesRenderContext) => ReactNode) | undefined
  icon: PropertyIcon | undefined
  options: readonly PersonPropertyOption[] | undefined
  pending: boolean
  property: RecordProperty
  value: RecordPropertyRawValue
  onValueChange: ((value: RecordPropertyRawValue) => void) | undefined
}

function resolveIcon(
  name: string | undefined,
  icons: RecordPropertyIconMap | undefined,
): PropertyIcon | undefined {
  if (name === undefined) return undefined
  if (icons && Object.hasOwn(icons, name)) return icons[name]
  return Object.hasOwn(propertyIcons, name)
    ? propertyIcons[name as keyof typeof propertyIcons]
    : undefined
}

export function useRecordPropertyRows<S extends RecordPropertiesDefinition>({
  icons,
  labels: labelsProp,
  loading,
  onValueChange,
  options,
  render,
  schema,
  value,
}: Readonly<RecordPropertiesProps<S>>): {
  labels: RecordPropertiesLabels
  rows: readonly RecordPropertyRow[]
} {
  const texts = usePatternTexts(
    'recordProperties',
    defaultRecordPropertiesLabels,
  )
  const labels = useMemo(
    () => ({ ...texts, ...labelsProp }),
    [labelsProp, texts],
  )
  const values = (value ??
    defaultRecordPropertiesValue(schema)) as ById<RecordPropertyRawValue>
  const loadingById = (
    typeof loading === 'object' ? loading : {}
  ) as ById<boolean>
  const optionsById = (options ?? {}) as ById<readonly PersonPropertyOption[]>
  const renderById = (render ?? {}) as ById<
    (context: RecordPropertiesRenderContext) => ReactNode
  >

  const shown = schema.properties.filter(
    ({ hideEmpty, id }: RecordProperty) =>
      !hideEmpty || isRecordPropertyFilled(values[id]),
  )
  const rows = shown.map((property) => ({
    custom: renderById[property.id],
    icon: resolveIcon(property.icon, icons),
    onValueChange: onValueChange
      ? (next: RecordPropertyRawValue) =>
          onValueChange(
            {
              ...values,
              [property.id]: next,
            } as unknown as RecordPropertiesValue<S>,
            { id: property.id as RecordPropertyIdOf<S> },
          )
      : undefined,
    options: optionsById[property.id],
    pending: loading === true || Boolean(loadingById[property.id]),
    property,
    value: values[property.id] ?? null,
  }))

  return { labels, rows }
}
