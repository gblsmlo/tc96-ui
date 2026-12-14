import { describe, expect, test } from 'bun:test'
import type { RecordDialogNoteFormValues } from './note-types'
import { recordDialogNoteDefaults, recordDialogNoteValues } from './note-values'

describe('recordDialogNoteValues', () => {
  test('keeps the picked properties, drops the headline description and adds the editor body', () => {
    const form = {
      description: '',
      priority: 'high',
      responsible: 'ana',
      status: 'todo',
      title: 'Reunião',
    } as unknown as RecordDialogNoteFormValues
    const body = [{ children: [{ text: 'Pauta' }], type: 'p' }]

    expect(recordDialogNoteValues(form, body)).toEqual({
      body,
      priority: 'high',
      responsible: 'ana',
      status: 'todo',
      title: 'Reunião',
    })
  })
})

describe('recordDialogNoteDefaults', () => {
  test('a new note starts as todo', () => {
    expect(recordDialogNoteDefaults(null)).toEqual({ status: 'todo' })
  })

  test('an edited note starts from its own title and properties', () => {
    expect(
      recordDialogNoteDefaults({
        body: [],
        id: 'n1',
        priority: 'high',
        responsible: 'ana',
        status: 'done',
        title: 'Reunião',
      } as unknown as Parameters<typeof recordDialogNoteDefaults>[0]),
    ).toEqual({
      priority: 'high',
      responsible: 'ana',
      status: 'done',
      title: 'Reunião',
    })
  })
})
