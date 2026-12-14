import type { PropertyIconKey } from '@tc96/core/vocabulary'
import {
  defaultRecordPropertiesValue,
  defineRecordProperties,
  type RecordPropertiesValue,
  type RecordProperty,
  selectRecordProperties,
} from '../../properties/lib/record-properties-schema'

type WithVocabularyIcon<P> = P extends RecordProperty
  ? Omit<P, 'icon'> & { readonly icon?: PropertyIconKey }
  : never

export type RecordDialogProperty = WithVocabularyIcon<RecordProperty>

export interface RecordDialogTextField {
  readonly label: string
  readonly placeholder?: string
}

export interface RecordDialogTitleField extends RecordDialogTextField {
  readonly required?: boolean
}

export interface RecordDialogHeadlineFields {
  readonly title: RecordDialogTitleField
  readonly description?: RecordDialogTextField
}

export interface RecordDialogTexts {
  readonly title: string
  readonly submit: string
  readonly moreProperties: string
  readonly submitting?: string
  readonly cancel?: string
  readonly createMore?: string
  readonly titleRequired?: string
  readonly saveFailed?: string
}

export interface RecordDialogDefinition {
  readonly key: string
  readonly headline: RecordDialogHeadlineFields
  readonly properties: readonly RecordDialogProperty[]
  readonly defaults: readonly string[]
  readonly createMore?: boolean
  readonly texts: RecordDialogTexts
}

declare const recordDialogSchemaBrand: unique symbol

export type RecordDialogSchema<
  D extends RecordDialogDefinition = RecordDialogDefinition,
> = D & { readonly [recordDialogSchemaBrand]?: true }

export interface RecordDialogHeadlineValue {
  readonly title: string
  readonly description: string
}

export type RecordDialogValue<D> = RecordDialogHeadlineValue &
  RecordPropertiesValue<D>

const headlineFields = ['title', 'description'] as const

function fail(message: string): never {
  throw new Error(`defineRecordDialog: ${message}`)
}

function validate(schema: RecordDialogDefinition) {
  if (schema.key === '') fail('empty key')
  if (schema.createMore && !schema.texts.createMore) {
    fail('createMore needs texts.createMore')
  }
  for (const property of schema.properties) {
    if ((headlineFields as readonly string[]).includes(property.id)) {
      fail(`"${property.id}" is a headline field`)
    }
  }
  try {
    defineRecordProperties({ properties: schema.properties })
  } catch (error) {
    fail(
      String(error instanceof Error ? error.message : error).replace(
        /^defineRecordProperties: /,
        '',
      ),
    )
  }
  const ids = new Set(schema.properties.map((property) => property.id))
  const seen = new Set<string>()
  for (const id of schema.defaults) {
    if (!ids.has(id)) fail(`default "${id}" is not a property`)
    if (seen.has(id)) fail(`duplicate default "${id}"`)
    seen.add(id)
  }
}

export function defineRecordDialog<const D extends RecordDialogDefinition>(
  schema: D,
): RecordDialogSchema<D> {
  validate(schema)
  return schema
}

export function defaultRecordDialogValue<D extends RecordDialogDefinition>(
  schema: D,
): RecordDialogValue<D> {
  return {
    ...defaultRecordPropertiesValue({ properties: schema.properties }),
    description: '',
    title: '',
  } as RecordDialogValue<D>
}

export function visibleRecordDialogProperties(
  schema: RecordDialogDefinition,
  visible?: readonly string[],
): readonly RecordDialogProperty[] {
  return selectRecordProperties(
    { properties: schema.properties },
    visible ?? schema.defaults,
  ) as readonly RecordDialogProperty[]
}

export function toggleRecordDialogProperty<Id extends string>(
  visible: readonly Id[],
  id: Id,
  shown: boolean,
): readonly Id[] {
  if (!shown) return visible.filter((item) => item !== id)
  return visible.includes(id) ? visible : [...visible, id]
}

export function recordDialogMenuProperties(
  schema: RecordDialogDefinition,
  visible?: readonly string[],
): readonly RecordDialogProperty[] {
  const shown = visibleRecordDialogProperties(schema, visible)
  return [
    ...shown,
    ...schema.properties.filter((property) => !shown.includes(property)),
  ]
}
