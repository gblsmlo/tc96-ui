import { describe, expect, test } from 'bun:test'
import {
  countRecordGroupValue,
  defineRecordGroup,
  type RecordGroupValue,
} from './record-group-schema'

const fieldsSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'status',
      kind: 'select',
      label: 'Status',
      options: [
        { label: 'Open', value: 'open' },
        { label: 'Closed', value: 'closed' },
      ],
    },
    { id: 'tags', kind: 'tags', label: 'Tags' },
    { id: 'risk', kind: 'badge', label: 'Risk' },
  ],
  title: 'Details',
})

const metricsSchema = defineRecordGroup({
  display: 'metrics',
  metrics: [
    { id: 'leads', label: 'Leads' },
    { id: 'revenue', label: 'Revenue' },
  ],
  title: 'Indicators',
})

describe('defineRecordGroup', () => {
  test('returns the schema it receives', () => {
    expect(fieldsSchema.fields).toHaveLength(3)
  })

  test('keeps the schema plain data', () => {
    expect(JSON.parse(JSON.stringify(fieldsSchema))).toEqual(fieldsSchema)
  })

  test('types the value from the schema', () => {
    const value: RecordGroupValue<typeof fieldsSchema> = {
      risk: { label: 'Above target', status: 'error' },
      status: 'open',
      tags: ['a'],
    }
    expect(value.status).toBe('open')
  })

  test.each([
    [
      'an empty field id',
      {
        display: 'fields',
        fields: [{ id: '', kind: 'text', label: 'Code' }],
        title: 'Details',
      },
      'a field has an empty id',
    ],
    [
      'a repeated field id',
      {
        display: 'fields',
        fields: [
          { id: 'code', kind: 'text', label: 'Code' },
          { id: 'code', kind: 'text', label: 'Code' },
        ],
        title: 'Details',
      },
      'duplicate field "code"',
    ],
    [
      'a repeated option',
      {
        display: 'fields',
        fields: [
          {
            id: 'status',
            kind: 'select',
            label: 'Status',
            options: [
              { label: 'Open', value: 'open' },
              { label: 'Open', value: 'open' },
            ],
          },
        ],
        title: 'Details',
      },
      'duplicate option of "status" "open"',
    ],
    [
      'a repeated metric id',
      {
        display: 'metrics',
        metrics: [
          { id: 'open', label: 'Open' },
          { id: 'open', label: 'Open' },
        ],
        title: 'Indicators',
      },
      'duplicate metric "open"',
    ],
    [
      'a repeated filter id',
      {
        display: 'list',
        filters: [
          { id: 'type', label: 'Type', options: [] },
          { id: 'type', label: 'Type', options: [] },
        ],
        title: 'Links',
      },
      'duplicate filter "type"',
    ],
    [
      'a repeated item action id',
      {
        actions: [
          { id: 'edit', label: 'Edit' },
          { id: 'edit', label: 'Edit' },
        ],
        display: 'list',
        title: 'Links',
      },
      'duplicate item action "edit"',
    ],
    [
      'a repeated add item id around a separator',
      {
        add: {
          items: [
            { id: 'note', label: 'Note' },
            { type: 'separator' },
            { id: 'note', label: 'Note' },
          ],
        },
        display: 'list',
        title: 'Links',
      },
      'duplicate add item "note"',
    ],
  ] as const)('throws on %s', (_, schema, message) => {
    expect(() => defineRecordGroup(schema)).toThrow(message)
  })
})

describe('countRecordGroupValue', () => {
  test('counts list items', () => {
    expect(
      countRecordGroupValue({ display: 'list', title: 'Links' }, [
        { id: 'a', title: 'A' },
        { id: 'b', title: 'B' },
      ]),
    ).toBe(2)
  })

  test('counts the fields and metrics that have a value', () => {
    expect(countRecordGroupValue(fieldsSchema, { status: null })).toBe(1)
    expect(countRecordGroupValue(metricsSchema, {})).toBe(0)
  })

  test('counts nothing without a value', () => {
    expect(countRecordGroupValue(fieldsSchema, undefined)).toBe(0)
  })
})

describe('defineRecordGroup add separators', () => {
  test('accepts several separators without ids', () => {
    const schema = {
      add: {
        items: [
          { id: 'a', label: 'A' },
          { type: 'separator' },
          { id: 'b', label: 'B' },
          { type: 'separator' },
        ],
      },
      display: 'list',
      title: 'Links',
    } as const

    expect(defineRecordGroup(schema)).toBe(schema)
  })
})
