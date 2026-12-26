import { expect, it } from 'bun:test'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { tasks1Definition } from './tasks-1-definition'

it('offers the table and the board, starts on the table and shows the sub-tasks', () => {
  expect(Object.keys(tasks1Definition.layouts)).toEqual(['datatable', 'kanban'])
  expect(initialCollectionState(tasks1Definition)).toMatchObject({
    layout: 'datatable',
    showSubRecords: true,
  })
})
