import { expect, test } from 'bun:test'
import { firstLoadOf } from '../layout-shared/test/first-load'

const firstLoad = firstLoadOf(
  'collection/composition/collection/collection.tsx',
)
const loadedFrom = (folder: string) =>
  firstLoad.files.filter((file) => file.startsWith(`${folder}/`))

test('the dialogs of the sub-records are not in the first load', () => {
  expect(loadedFrom('checklist')).toEqual([])
  expect(loadedFrom('record-dialog')).toEqual([])
  expect(loadedFrom('record-group')).toEqual([])
})

test('a screen without the data grid or the calendar loads neither', () => {
  expect(loadedFrom('data-grid')).toEqual([])
  expect(loadedFrom('calendar-view')).toEqual([])
})

test('a table that does not reorder its rows loads no drag library', () => {
  expect(
    firstLoad.packages.filter((name) => name.startsWith('@dnd-kit/')),
  ).toEqual([])
})

test('the table engine loads with a table layout, not with the screen', () => {
  expect(firstLoad.files).not.toContain('data-table/use-data-table.ts')
  expect(firstLoad.files).not.toContain('data-table/data-table-features.ts')
})
