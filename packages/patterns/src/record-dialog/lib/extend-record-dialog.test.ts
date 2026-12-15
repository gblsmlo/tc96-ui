import { describe, expect, expectTypeOf, test } from 'bun:test'
import type { ScheduleValue } from '../../properties/display/schedule/schedule-value'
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
