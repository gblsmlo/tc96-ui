import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import type {
  RecordPropertyIconMap,
  RecordPropertyRawValue,
} from '@tc96/ui/patterns/properties/composition/record-property-value/record-property-value'
import {
  defaultRecordPropertiesValue,
  type PropertyIcon,
  type RecordPropertiesDefinition,
  type RecordPropertiesValue,
  type RecordProperty,
  type RecordPropertyIdOf,
  selectRecordProperties,
} from '@tc96/ui/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-property'
import { type ReactNode, useMemo } from 'react'
import { resolveRecordPropertiesLabels } from './labels'
import { defaultRecordPropertiesSchema } from './schema-ui'
import type {
  RecordPropertiesLabels,
  RecordPropertiesProps,
  RecordPropertiesRenderContext,
} from './types'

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
  schema = defaultRecordPropertiesSchema as unknown as S,
  value,
  visible,
}: Readonly<RecordPropertiesProps<S>>): {
  labels: RecordPropertiesLabels
  rows: readonly RecordPropertyRow[]
} {
  const labels = useMemo(
    () => resolveRecordPropertiesLabels(labelsProp),
    [labelsProp],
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

  const rows = selectRecordProperties(schema, visible).map((property) => ({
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
