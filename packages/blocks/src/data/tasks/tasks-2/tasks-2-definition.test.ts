import { expect, it } from 'bun:test'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { tasks2Definition } from './tasks-2-definition'

it('offers the list and the board, starts on the list and shows the sub-tasks', () => {
  expect(Object.keys(tasks2Definition.layouts)).toEqual(['list', 'kanban'])
  expect(initialCollectionState(tasks2Definition)).toMatchObject({
    layout: 'list',
    showSubRecords: true,
  })
})
