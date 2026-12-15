import { describe, expect, test } from 'bun:test'
import { defineRecordProperties } from './record-properties-schema'
import {
  isRecordPropertyVisible,
  recordPropertyIssue,
  recordPropertyIssues,
  recordPropertyLabel,
} from './record-property-rules'

const schema = defineRecordProperties({
  properties: [
    { id: 'method', kind: 'select', label: 'Method', required: true },
    {
      id: 'lastFour',
      kind: 'text',
      label: 'Last four',
      pattern: '^\\d{4}$',
      required: true,
      visibleWhen: { property: 'method', equals: 'card' },
    },
    { id: 'amount', kind: 'money', label: 'Amount', min: 1, required: true },
    { id: 'installments', kind: 'number', label: 'Installments', max: 12 },
    {
      id: 'dueOn',
      kind: 'date',
      label: 'Due',
      labelWhen: {
        label: 'First due',
        when: { property: 'installments', above: 1 },
      },
      notAfterToday: true,
    },
  ],
})

const [method, lastFour, amount, installments, dueOn] = schema.properties

describe('record property rules', () => {
  test('shows a property only while its condition holds', () => {
    expect(isRecordPropertyVisible(lastFour, { method: 'pix' })).toBe(false)
    expect(isRecordPropertyVisible(lastFour, { method: 'card' })).toBe(true)
  })

  test('switches the label with its condition', () => {
    expect(recordPropertyLabel(dueOn, { installments: 1 })).toBe('Due')
    expect(recordPropertyLabel(dueOn, { installments: 3 })).toBe('First due')
    expect(recordPropertyLabel(dueOn, { installments: '1' })).toBe('Due')
    expect(recordPropertyLabel(dueOn, { installments: '3' })).toBe('First due')
  })

  test('reports required, range, pattern, invalid and future values', () => {
    expect(recordPropertyIssue(method, null)).toBe('required')
    expect(recordPropertyIssue(amount, 0)).toBe('range')
    expect(recordPropertyIssue(amount, Number.NaN)).toBe('invalid')
    expect(recordPropertyIssue(installments, 13)).toBe('range')
    expect(recordPropertyIssue(installments, null)).toBeNull()
    expect(recordPropertyIssue(lastFour, '12a4')).toBe('pattern')
    expect(
      recordPropertyIssue(dueOn, '2026-12-16', { today: '2026-12-15' }),
    ).toBe('future')
    expect(
      recordPropertyIssue(dueOn, '2026-12-15', { today: '2026-12-15' }),
    ).toBeNull()
  })

  test('skips the issues of hidden properties', () => {
    expect(
      recordPropertyIssues(schema.properties, { amount: 100, method: 'pix' }),
    ).toEqual({})
    expect(
      recordPropertyIssues(schema.properties, { amount: 100, method: 'card' }),
    ).toEqual({ lastFour: 'required' })
  })

  test('rejects a condition on a missing property', () => {
    expect(() =>
      defineRecordProperties({
        properties: [
          {
            id: 'a',
            kind: 'text',
            label: 'A',
            visibleWhen: { property: 'b', filled: true },
          },
        ],
      }),
    ).toThrow('"a" depends on "b"')
  })
})
