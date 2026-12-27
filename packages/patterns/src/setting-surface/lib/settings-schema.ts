export type SettingsIconName = string

export interface SettingsSchemaOption<V extends string = string> {
  readonly value: V
  readonly label: string
}

interface SettingsFieldBase {
  readonly id: string
  readonly title: string
  readonly description?: string
  readonly icon?: SettingsIconName
}

export interface SettingsSwitchField extends SettingsFieldBase {
  readonly control: 'switch'
}

export interface SettingsInputField extends SettingsFieldBase {
  readonly control: 'input'
  /** The keyboard a touch device opens. */
  readonly inputMode?: 'decimal' | 'email' | 'numeric' | 'text' | 'url'
  readonly placeholder?: string
  /** The unit after the input, such as "days". */
  readonly unit?: string
}

export interface SettingsSelectField extends SettingsFieldBase {
  readonly control: 'select'
  readonly options: readonly SettingsSchemaOption[]
  /** The text of a select with no value yet; only with it may the value be `null`. */
  readonly placeholder?: string
}

export interface SettingsSlotField {
  readonly id: string
  readonly control: 'slot'
}

export type SettingsValueField =
  SettingsSwitchField | SettingsInputField | SettingsSelectField

export type SettingsField = SettingsValueField | SettingsSlotField

export type SettingsControl = SettingsField['control']

export interface SettingsDefinition {
  readonly fields: readonly SettingsField[]
}

type FieldsOf<D> = D extends { readonly fields: readonly (infer F)[] }
  ? F
  : never

export type SettingsFieldIdOf<D> =
  FieldsOf<D> extends infer F
    ? F extends { readonly control: 'slot' }
      ? never
      : F extends { readonly id: infer Id extends string }
        ? Id
        : never
    : never

export type SettingsSlotIdOf<D> =
  FieldsOf<D> extends infer F
    ? F extends {
        readonly control: 'slot'
        readonly id: infer Id extends string
      }
      ? Id
      : never
    : never

export type SettingsFieldValue<F> = F extends { readonly control: 'switch' }
  ? boolean
  : F extends {
        readonly control: 'select'
        readonly options: readonly { readonly value: infer V }[]
      }
    ? F extends { readonly placeholder: string }
      ? V | null
      : V
    : F extends { readonly control: 'input' }
      ? string
      : never

export type SettingsValue<D> = {
  readonly [
    F in FieldsOf<D> as F extends { readonly control: 'slot' }
      ? never
      : F extends { readonly id: infer Id extends string }
        ? Id
        : never
  ]: SettingsFieldValue<F>
}

export type SettingsSchema<D extends SettingsDefinition = SettingsDefinition> =
  D & { readonly defaults: SettingsValue<D> }

export type AnySettingsSchema = SettingsDefinition & {
  readonly defaults: unknown
}

export interface SettingsChangeDetails<S = AnySettingsSchema> {
  readonly id: SettingsFieldIdOf<S>
}

type ValueRecord = Readonly<Record<string, unknown>>

interface WideSchema extends SettingsDefinition {
  readonly defaults: ValueRecord
}

function fail(message: string): never {
  throw new Error(`defineSettings: ${message}`)
}

function isRecord(value: unknown): value is ValueRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isValueField(field: SettingsField): field is SettingsValueField {
  return field.control !== 'slot'
}

function isFieldValue(field: SettingsValueField, value: unknown): boolean {
  switch (field.control) {
    case 'switch':
      return typeof value === 'boolean'
    case 'input':
      return typeof value === 'string'
    case 'select':
      return (
        (value === null && field.placeholder !== undefined) ||
        field.options.some((option) => option.value === value)
      )
  }
}

function validateSchema(schema: WideSchema) {
  if (schema.fields.length === 0) fail('fields must not be empty')
  const ids = new Set<string>()
  for (const field of schema.fields) {
    if (field.id === '') fail('a field id must not be empty')
    if (ids.has(field.id)) fail(`duplicate id "${field.id}"`)
    ids.add(field.id)
    if (field.control === 'select') {
      if (field.options.length === 0) {
        fail(`select "${field.id}" has no options`)
      }
      const values = new Set<string>()
      for (const option of field.options) {
        if (values.has(option.value)) {
          fail(`select "${field.id}" repeats option "${option.value}"`)
        }
        values.add(option.value)
      }
    }
  }
  if (!isRecord(schema.defaults)) fail('defaults must be an object')
  const valueFields = schema.fields.filter(isValueField)
  for (const key of Object.keys(schema.defaults)) {
    if (!valueFields.some((field) => field.id === key)) {
      fail(`defaults has unknown key "${key}"`)
    }
  }
  for (const field of valueFields) {
    if (!(field.id in schema.defaults)) {
      fail(`defaults is missing "${field.id}"`)
    }
    if (!isFieldValue(field, schema.defaults[field.id])) {
      fail(`defaults has an invalid value for "${field.id}"`)
    }
  }
}

/** Validates a schema and returns it, throwing on the first problem found. */
export function defineSettings<const D extends SettingsDefinition>(
  schema: D & { readonly defaults: SettingsValue<D> },
): SettingsSchema<D>
export function defineSettings(schema: WideSchema): WideSchema {
  validateSchema(schema)
  return schema
}

/** Returns a copy of the schema defaults, the starting value of the fields. */
export function defaultSettingsValue<S extends AnySettingsSchema>(
  schema: S,
): SettingsValue<S>
export function defaultSettingsValue(schema: WideSchema): ValueRecord {
  return { ...schema.defaults }
}

/**
 * Reads a stored value back without ever throwing: each field keeps a stored
 * value of the right type (an option the select still lists), every other
 * field takes its default, and unknown keys are dropped.
 */
export function restoreSettingsValue<S extends AnySettingsSchema>(
  schema: S,
  stored: unknown,
): SettingsValue<S>
export function restoreSettingsValue(
  schema: WideSchema,
  stored: unknown,
): ValueRecord {
  const source = isRecord(stored) ? stored : {}
  return Object.fromEntries(
    schema.fields.filter(isValueField).map((field) => {
      const saved = source[field.id]
      return [
        field.id,
        isFieldValue(field, saved) ? saved : schema.defaults[field.id],
      ]
    }),
  )
}

/** Returns a copy of `value` with one field changed, typed as the schema value. */
export function setSettingsField<S extends AnySettingsSchema>(
  schema: S,
  value: SettingsValue<S>,
  id: SettingsFieldIdOf<S>,
  next: unknown,
): SettingsValue<S>
export function setSettingsField(
  _schema: WideSchema,
  value: unknown,
  id: string,
  next: unknown,
): ValueRecord {
  return { ...(isRecord(value) ? value : {}), [id]: next }
}
