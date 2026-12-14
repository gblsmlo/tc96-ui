import {
  emptyScheduleValue,
  type ScheduleValue,
} from '../display/schedule/schedule-value'

export type RecordPropertyIconName = string

export interface RecordPropertyAppearance {
  readonly kind: 'priority' | 'status'
  readonly value: string
}

export interface RecordPropertySchemaOption<V extends string = string> {
  readonly value: V
  readonly label: string
  readonly icon?: RecordPropertyIconName
  readonly appearance?: RecordPropertyAppearance
  readonly fallback?: string
  readonly imageUrl?: string
  readonly supportingLabel?: string
}

interface RecordPropertyBase {
  readonly id: string
  readonly label: string
  readonly icon?: RecordPropertyIconName
  readonly placeholder?: string
  readonly readOnly?: boolean
}

interface RecordPropertyWithOptions extends RecordPropertyBase {
  readonly options?: readonly RecordPropertySchemaOption[]
}

export interface RecordSelectProperty extends RecordPropertyWithOptions {
  readonly kind: 'select'
  readonly allowEmpty?: boolean
}

export interface RecordPersonProperty extends RecordPropertyWithOptions {
  readonly kind: 'person'
  readonly display?: 'avatar' | 'full'
}

export interface RecordPeopleProperty extends RecordPropertyWithOptions {
  readonly kind: 'people'
  readonly display?: 'chips' | 'stack'
}

export interface RecordTagsProperty extends RecordPropertyWithOptions {
  readonly kind: 'tags'
  readonly display?: 'chips' | 'count'
}

export interface RecordDateProperty extends RecordPropertyBase {
  readonly kind: 'date'
  readonly allowClear?: boolean
}

export interface RecordTextProperty extends RecordPropertyBase {
  readonly kind: 'text'
  readonly copyable?: boolean
}

export interface RecordScheduleProperty extends RecordPropertyBase {
  readonly kind: 'schedule'
}

export type RecordProperty =
  | RecordDateProperty
  | RecordPeopleProperty
  | RecordPersonProperty
  | RecordScheduleProperty
  | RecordSelectProperty
  | RecordTagsProperty
  | RecordTextProperty

export type RecordPropertyKind = RecordProperty['kind']

export interface RecordPropertiesDefinition {
  readonly properties: readonly RecordProperty[]
}

declare const recordPropertiesSchemaBrand: unique symbol

export type RecordPropertiesSchema<
  D extends RecordPropertiesDefinition = RecordPropertiesDefinition,
> = D & { readonly [recordPropertiesSchemaBrand]?: true }

export type RecordPropertiesOf<D> = D extends {
  readonly properties: readonly (infer P)[]
}
  ? P
  : never

export type RecordPropertyIdOf<D> = RecordPropertiesOf<D> extends infer P
  ? P extends { readonly id: infer Id extends string }
    ? Id
    : never
  : never

export type RecordPropertyOptionValueOf<P> = P extends {
  readonly options: readonly { readonly value: infer V }[]
}
  ? V
  : string

export type RecordPropertyValueOf<P> = P extends {
  readonly kind: 'people' | 'tags'
}
  ? readonly RecordPropertyOptionValueOf<P>[]
  : P extends { readonly kind: 'schedule' }
    ? ScheduleValue
    : P extends { readonly kind: 'person' | 'select' }
      ? RecordPropertyOptionValueOf<P> | null
      : string | null

export type RecordPropertiesValue<D> = {
  readonly [P in RecordPropertiesOf<D> as P extends {
    readonly id: infer Id extends string
  }
    ? Id
    : never]: RecordPropertyValueOf<P>
}

export type RecordPropertyRuntimeIdOf<D> = RecordPropertiesOf<D> extends infer P
  ? P extends {
      readonly kind: 'people' | 'person' | 'select' | 'tags'
      readonly id: infer Id extends string
    }
    ? Id
    : never
  : never

export interface RecordPropertiesChangeDetails<Id extends string = string> {
  readonly id: Id
}

function fail(message: string): never {
  throw new Error(`defineRecordProperties: ${message}`)
}

function validate(schema: RecordPropertiesDefinition) {
  const seen = new Set<string>()
  for (const property of schema.properties) {
    if (property.id === '') fail('a property has an empty id')
    if (seen.has(property.id)) fail(`duplicate id "${property.id}"`)
    seen.add(property.id)
    if (!('options' in property) || !property.options) continue
    const values = new Set<string>()
    for (const option of property.options) {
      if (values.has(option.value)) {
        fail(`duplicate option "${option.value}" in "${property.id}"`)
      }
      values.add(option.value)
    }
  }
}

export function defineRecordProperties<
  const D extends RecordPropertiesDefinition,
>(schema: D): RecordPropertiesSchema<D> {
  validate(schema)
  return schema
}

export function isRecordPropertyList(
  property: RecordProperty,
): property is RecordPeopleProperty | RecordTagsProperty {
  return property.kind === 'people' || property.kind === 'tags'
}

function defaultRecordPropertyValue(property: RecordProperty) {
  if (isRecordPropertyList(property)) return []
  if (property.kind === 'schedule') return { ...emptyScheduleValue }
  return null
}

export function defaultRecordPropertiesValue<
  S extends RecordPropertiesDefinition,
>(schema: S): RecordPropertiesValue<S> {
  return Object.fromEntries(
    schema.properties.map((property) => [
      property.id,
      defaultRecordPropertyValue(property),
    ]),
  ) as RecordPropertiesValue<S>
}

export function selectRecordProperties<S extends RecordPropertiesDefinition>(
  schema: S,
  visible?: readonly string[],
): readonly RecordProperty[] {
  if (!visible) return schema.properties
  return visible.flatMap((id) =>
    schema.properties.filter((property) => property.id === id),
  )
}
