import { describe, expect, test } from 'bun:test'
import {
  defaultSettingsValue,
  defineSettings,
  restoreSettingsValue,
  type SettingsValue,
  setSettingsField,
} from './settings-schema'

const schema = defineSettings({
  defaults: { email: true, fontSize: 'default', name: 'Acme Legal' },
  fields: [
    { control: 'switch', icon: 'bell', id: 'email', title: 'Email' },
    { control: 'input', id: 'name', title: 'Workspace name' },
    {
      control: 'select',
      id: 'fontSize',
      options: [
        { label: 'Small', value: 'small' },
        { label: 'Default', value: 'default' },
        { label: 'Large', value: 'large' },
      ],
      title: 'Font size',
    },
  ],
})

describe('defineSettings', () => {
  test('returns the schema unchanged and survives a JSON round trip', () => {
    expect(JSON.parse(JSON.stringify(schema))).toEqual(schema)
  })

  test('types each field value from its control', () => {
    const value: SettingsValue<typeof schema> = {
      email: false,
      fontSize: 'large',
      name: 'Acme',
    }
    // @ts-expect-error not an option of the select
    const wrong: SettingsValue<typeof schema>['fontSize'] = 'huge'
    expect([value, wrong]).toHaveLength(2)
  })

  test.each([
    [{ defaults: {}, fields: [] }, 'fields must not be empty'],
    [
      {
        defaults: { a: true },
        fields: [
          { control: 'switch', id: 'a', title: 'A' },
          { control: 'switch', id: 'a', title: 'B' },
        ],
      },
      'duplicate id "a"',
    ],
    [
      {
        defaults: { a: '' },
        fields: [{ control: 'select', id: 'a', options: [], title: 'A' }],
      },
      'select "a" has no options',
    ],
    [
      {
        defaults: { a: 'x' },
        fields: [
          {
            control: 'select',
            id: 'a',
            options: [
              { label: 'X', value: 'x' },
              { label: 'X again', value: 'x' },
            ],
            title: 'A',
          },
        ],
      },
      'select "a" repeats option "x"',
    ],
    [
      {
        defaults: { a: true, b: true },
        fields: [{ control: 'switch', id: 'a', title: 'A' }],
      },
      'defaults has unknown key "b"',
    ],
    [
      { defaults: {}, fields: [{ control: 'input', id: 'a', title: 'A' }] },
      'defaults is missing "a"',
    ],
    [
      {
        defaults: { a: 'yes' },
        fields: [{ control: 'switch', id: 'a', title: 'A' }],
      },
      'defaults has an invalid value for "a"',
    ],
    [
      {
        defaults: { a: 'huge' },
        fields: [
          {
            control: 'select',
            id: 'a',
            options: [{ label: 'Small', value: 'small' }],
            title: 'A',
          },
        ],
      },
      'defaults has an invalid value for "a"',
    ],
  ])('throws on an invalid schema: %#', (definition, message) => {
    expect(() => defineSettings(definition as never)).toThrow(
      `defineSettings: ${message}`,
    )
  })
})

describe('slot fields', () => {
  const withSlot = defineSettings({
    defaults: { email: true },
    fields: [
      { control: 'switch', id: 'email', title: 'Email' },
      { control: 'slot', id: 'tags' },
    ],
  })

  test('hold no value', () => {
    const value: SettingsValue<typeof withSlot> = { email: false }
    // @ts-expect-error a slot has no value
    const wrong: SettingsValue<typeof withSlot> = { email: false, tags: 1 }
    expect([value, wrong]).toHaveLength(2)
    expect(restoreSettingsValue(withSlot, { email: false, tags: 'x' })).toEqual(
      { email: false },
    )
  })

  test('throws on a default for a slot or a repeated slot id', () => {
    expect(() =>
      defineSettings({
        defaults: { tags: true },
        fields: [{ control: 'slot', id: 'tags' }],
      } as never),
    ).toThrow('defineSettings: defaults has unknown key "tags"')
    expect(() =>
      defineSettings({
        defaults: {},
        fields: [
          { control: 'slot', id: 'tags' },
          { control: 'slot', id: 'tags' },
        ],
      } as never),
    ).toThrow('defineSettings: duplicate id "tags"')
  })
})

describe('defaultSettingsValue', () => {
  test('returns a copy of the defaults', () => {
    const value = defaultSettingsValue(schema)
    expect(value).toEqual(schema.defaults)
    expect(value).not.toBe(schema.defaults)
  })
})

describe('restoreSettingsValue', () => {
  test('keeps valid stored values and drops unknown keys', () => {
    expect(
      restoreSettingsValue(schema, {
        email: false,
        fontSize: 'large',
        name: 'Acme Partners',
        removed: 1,
      }),
    ).toEqual({ email: false, fontSize: 'large', name: 'Acme Partners' })
  })

  test('puts an invalid stored value back at its default', () => {
    expect(
      restoreSettingsValue(schema, { email: 'no', fontSize: 'huge', name: 3 }),
    ).toEqual(schema.defaults)
  })

  test.each([undefined, null, 'text', [true]])(
    'returns the defaults for %p',
    (stored) => {
      expect(restoreSettingsValue(schema, stored)).toEqual(schema.defaults)
    },
  )
})

describe('setSettingsField', () => {
  test('changes one field and keeps the others', () => {
    const value = defaultSettingsValue(schema)
    const next = setSettingsField(schema, value, 'email', false)
    expect(next).toEqual({ ...schema.defaults, email: false })
    expect(value).toEqual(schema.defaults)
  })
})

describe('a select with a placeholder', () => {
  const unset = defineSettings({
    defaults: { base: null },
    fields: [
      {
        control: 'select',
        id: 'base',
        options: [{ label: 'Gross', value: 'gross' }],
        placeholder: 'Pick a base',
        title: 'Base',
      },
    ],
  })

  test('may have no value, and restores it', () => {
    expect(restoreSettingsValue(unset, { base: null })).toEqual({ base: null })
    expect(restoreSettingsValue(unset, { base: 'gone' })).toEqual({
      base: null,
    })
  })

  test('without the placeholder, no value is refused', () => {
    const { placeholder: _, ...field } = unset.fields[0]
    expect(() =>
      defineSettings({ defaults: { base: null }, fields: [field] } as never),
    ).toThrow('invalid value for "base"')
  })
})
