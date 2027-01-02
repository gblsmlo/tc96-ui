import { describe, expect, expectTypeOf, test } from 'bun:test'
import type { ScheduleValue } from '../../../properties/display/schedule/schedule-value'
import { extendRecordDialog } from './extend-record-dialog'
import {
  defineRecordDialog,
  type RecordDialogValue,
} from './record-dialog-schema'

const schema = defineRecordDialog({
  key: 'tasks',
  headline: { title: { label: 'Task title', required: true } },
  properties: [
    { id: 'status', kind: 'select', label: 'Status' },
    { id: 'assigneeIds', kind: 'people', label: 'Assignees' },
    { id: 'kindId', kind: 'select', label: 'Project' },
  ],
  defaults: ['status', 'assigneeIds'],
  texts: { moreProperties: 'More', submit: 'Create', title: 'New task' },
})

describe('extendRecordDialog', () => {
  test('appends the added properties after the schema ones', () => {
    const extended = extendRecordDialog(schema, {
      add: {
        properties: [{ id: 'schedule', kind: 'schedule', label: 'Start' }],
      },
    })
    expect(extended.properties.map((property) => property.id)).toEqual([
      'status',
      'assigneeIds',
      'kindId',
      'schedule',
    ])
    expectTypeOf<
      RecordDialogValue<typeof extended>['schedule']
    >().toEqualTypeOf<ScheduleValue>()
  })

  test('patches a property by id and keeps its kind', () => {
    const extended = extendRecordDialog(schema, {
      change: { properties: { kindId: { label: 'Type' } } },
    })
    expect(
      extended.properties.find((property) => property.id === 'kindId'),
    ).toEqual({
      id: 'kindId',
      kind: 'select',
      label: 'Type',
    })
  })

  test('drops a removed property from the properties and the defaults', () => {
    const extended = extendRecordDialog(schema, {
      add: {
        properties: [{ id: 'assignee', kind: 'person', label: 'Assignee' }],
      },
      remove: { properties: ['assigneeIds'] },
    })
    expect(extended.properties.map((property) => property.id)).toEqual([
      'status',
      'kindId',
      'assignee',
    ])
    expect(extended.defaults).toEqual(['status'])
    expectTypeOf<keyof RecordDialogValue<typeof extended>>().toEqualTypeOf<
      'assignee' | 'kindId' | 'status' | 'title' | 'description'
    >()
  })

  test('replaces the defaults and merges the texts', () => {
    const extended = extendRecordDialog(schema, {
      change: { defaults: ['kindId'], texts: { submit: 'Save' } },
    })
    expect(extended.defaults).toEqual(['kindId'])
    expect(extended.texts).toEqual({
      moreProperties: 'More',
      submit: 'Save',
      title: 'New task',
    })
  })

  test('throws on an id the schema does not have', () => {
    expect(() =>
      extendRecordDialog(schema, { remove: { properties: ['due'] } }),
    ).toThrow('extendRecordDialog: remove "due" is not a property')
    expect(() =>
      extendRecordDialog(schema, {
        change: { properties: { due: { label: 'Due' } } },
      }),
    ).toThrow('extendRecordDialog: change "due" is not a property')
    expect(() =>
      extendRecordDialog(schema, { change: { defaults: ['due'] } }),
    ).toThrow('defineRecordDialog: default "due" is not a property')
  })

  test('throws on an added id that clashes with the schema', () => {
    expect(() =>
      extendRecordDialog(schema, {
        add: { properties: [{ id: 'status', kind: 'text', label: 'Status' }] },
      }),
    ).toThrow()
  })
})

const stepped = defineRecordDialog({
  key: 'alvara',
  properties: [
    { id: 'amount', kind: 'money', label: 'Amount' },
    { id: 'account', kind: 'select', label: 'Account' },
    { id: 'payer', kind: 'select', label: 'Payer' },
  ],
  defaults: ['amount', 'account', 'payer'],
  groups: [
    { id: 'values', label: 'Values', properties: ['amount', 'account'] },
    { id: 'payer', label: 'Payer', properties: ['payer'] },
    { id: 'preview', label: 'Preview', properties: [] },
  ],
  texts: { next: 'Next', previous: 'Back', submit: 'Save', title: 'New' },
})

const stepsOf = (schema: {
  groups?: readonly { id: string; properties: readonly string[] }[]
}) => schema.groups?.map(({ id, properties }) => [id, ...properties])

describe('extendRecordDialog with steps', () => {
  test('keeps the closing step with no properties and adds to the last step with properties', () => {
    const extended = extendRecordDialog(stepped, {
      add: { properties: [{ id: 'note', kind: 'text', label: 'Note' }] },
    })
    expect(stepsOf(extended)).toEqual([
      ['values', 'amount', 'account'],
      ['payer', 'payer', 'note'],
      ['preview'],
    ])
  })

  test('adds to the step named in group', () => {
    const extended = extendRecordDialog(stepped, {
      add: {
        group: 'values',
        properties: [{ id: 'note', kind: 'text', label: 'Note' }],
      },
    })
    expect(stepsOf(extended)?.[0]).toEqual([
      'values',
      'amount',
      'account',
      'note',
    ])
  })

  test('places new steps before the closing preview', () => {
    const extended = extendRecordDialog(stepped, {
      add: {
        groups: [{ id: 'court', label: 'Court', properties: ['court'] }],
        properties: [{ id: 'court', kind: 'text', label: 'Court' }],
      },
    })
    expect(stepsOf(extended)).toEqual([
      ['values', 'amount', 'account'],
      ['payer', 'payer'],
      ['court', 'court'],
      ['preview'],
    ])
  })

  test('drops a step emptied by remove', () => {
    const extended = extendRecordDialog(stepped, {
      remove: { properties: ['payer'] },
    })
    expect(stepsOf(extended)).toEqual([
      ['values', 'amount', 'account'],
      ['preview'],
    ])
  })

  test('throws on a group that is not a step', () => {
    expect(() =>
      extendRecordDialog(stepped, {
        add: {
          group: 'preview',
          properties: [{ id: 'note', kind: 'text', label: 'Note' }],
        },
      }),
    ).toThrow('extendRecordDialog: group "preview" is not a step')
  })
})

describe('extendRecordDialog with a money title', () => {
  test('keeps the amount under its own id, with no title', () => {
    const amount = defineRecordDialog({
      key: 'transfer',
      headline: {
        title: {
          id: 'amountCents',
          kind: 'money',
          label: 'Amount',
          min: 1,
          required: true,
        },
      },
      properties: [{ id: 'day', kind: 'date', label: 'Day' }],
      defaults: ['day'],
      texts: { submit: 'Save', title: 'New' },
    })
    const extended = extendRecordDialog(amount, {
      change: {
        headline: {
          title: { id: 'amountCents', kind: 'money', label: 'Valor' },
        },
      },
    })
    expectTypeOf<
      RecordDialogValue<typeof extended>['amountCents']
    >().toEqualTypeOf<number | null>()
    expectTypeOf<RecordDialogValue<typeof extended>>().not.toHaveProperty(
      'title',
    )
    expect(extended.headline.title).toEqual({
      id: 'amountCents',
      kind: 'money',
      label: 'Valor',
    })
  })
})
