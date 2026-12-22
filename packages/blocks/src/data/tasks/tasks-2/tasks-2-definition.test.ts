import { expect, it } from 'bun:test'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { tasks2Definition } from './tasks-2-definition'

it('has sub-tasks, starts on the table and creates only tasks', () => {
  expect(tasks2Definition.record.subRecords).toMatchObject({
    completed: 'completed',
    field: 'subtasks',
  })
  expect(initialCollectionState(tasks2Definition).layout).toBe('datatable')
  expect<readonly string[]>(tasks2Definition.create.options).toEqual(['task'])
})
