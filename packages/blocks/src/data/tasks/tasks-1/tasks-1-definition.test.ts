import { expect, it } from 'bun:test'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { tasks1Definition } from './tasks-1-definition'

it('is flat, starts on the list and creates only tasks', () => {
  expect(tasks1Definition.record).not.toHaveProperty('subRecords')
  expect(initialCollectionState(tasks1Definition).layout).toBe('list')
  expect<readonly string[]>(tasks1Definition.create.options).toEqual(['task'])
})
