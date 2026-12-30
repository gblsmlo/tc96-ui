import { describe, expect, test } from 'bun:test'
import { emptyScheduleValue } from '../display/schedule/schedule-value'
import {
  defaultRecordPropertiesValue,
  defineRecordProperties,
  type RecordPropertiesValue,
  selectRecordProperties,
} from './record-properties-schema'

const schema = defineRecordProperties({
  properties: [
    {
      id: 'status',
      kind: 'select',
      label: 'Status',
      icon: 'status',
      options: [
        {
          appearance: { kind: 'status', value: 'open' },
          label: 'Open',
          value: 'open',
        },
        { label: 'Closed', value: 'closed' },
      ],
    },
    { id: 'owner', kind: 'person', label: 'Owner' },
    { id: 'tags', kind: 'tags', label: 'Tags' },
    { id: 'dueDate', kind: 'date', label: 'Due date' },
    { id: 'code', kind: 'text', label: 'Code' },
    { id: 'when', kind: 'schedule', label: 'When' },
  ],
})

describe('defineRecordProperties', () => {
  test('returns the schema unchanged and survives a JSON round trip', () => {
    expect(JSON.parse(JSON.stringify(schema))).toEqual(schema)
  })

  test('throws on a repeated id', () => {
    expect(() =>
      defineRecordProperties({
        properties: [
          { id: 'a', kind: 'text', label: 'A' },
          { id: 'a', kind: 'date', label: 'A' },
        ],
      }),
    ).toThrow('duplicate id "a"')
  })

  test('throws on an empty id', () => {
    expect(() =>
      defineRecordProperties({
        properties: [{ id: '', kind: 'text', label: 'A' }],
      }),
    ).toThrow('empty id')
  })

  test('throws on a repeated option value', () => {
    expect(() =>
      defineRecordProperties({
        properties: [
          {
            id: 'type',
            kind: 'select',
            label: 'Type',
            options: [
              { label: 'A', value: 'a' },
              { label: 'B', value: 'a' },
            ],
          },
        ],
      }),
    ).toThrow('duplicate option "a" in "type"')
  })
})

describe('defaultRecordPropertiesValue', () => {
  test('gives lists to tags and people and null to the rest', () => {
    expect(defaultRecordPropertiesValue(schema)).toEqual({
      code: null,
      dueDate: null,
      owner: null,
      status: null,
      tags: [],
      when: emptyScheduleValue,
    })
  })

  test('gives a list to an email or a phone with multiple', () => {
    const contact = defineRecordProperties({
      properties: [
        { id: 'emails', kind: 'email', label: 'Email', multiple: true },
        { id: 'phone', kind: 'phone', label: 'Phone' },
      ],
    })
    const value: RecordPropertiesValue<typeof contact> = {
      emails: ['ana@example.com'],
      phone: null,
    }
    expect(defaultRecordPropertiesValue(contact)).toEqual({
      ...value,
      emails: [],
    })
  })

  test('gives each schedule its own copy of the empty value', () => {
    const first = defaultRecordPropertiesValue(schema)
    const second = defaultRecordPropertiesValue(schema)
    expect(first.when).not.toBe(second.when)
    expect(first.when).toEqual(emptyScheduleValue)
  })

  test('types the value from the schema', () => {
    const value: RecordPropertiesValue<typeof schema> = {
      code: 'A-1',
      dueDate: null,
      owner: 'ana',
      status: 'closed',
      tags: ['client'],
      when: { ...emptyScheduleValue, allDay: false, startTime: '09:00' },
    }
    const invalid: RecordPropertiesValue<typeof schema> = {
      ...value,
      // @ts-expect-error an option outside the schema is a type error
      status: 'other',
    }
    expect(String(invalid.status)).toBe('other')
  })
})

describe('selectRecordProperties', () => {
  test('returns every property without visible', () => {
    expect(selectRecordProperties(schema).map((p) => p.id)).toEqual([
      'status',
      'owner',
      'tags',
      'dueDate',
      'code',
      'when',
    ])
  })

  test('follows the order of visible and skips unknown ids', () => {
    expect(
      selectRecordProperties(schema, ['tags', 'missing', 'status']).map(
        (p) => p.id,
      ),
    ).toEqual(['tags', 'status'])
  })
})
