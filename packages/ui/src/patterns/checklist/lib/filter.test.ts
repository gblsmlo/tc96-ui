import { expect, test } from 'bun:test'
import { checklistFilterNarrows } from './filter'

const filters = [
  {
    allLabel: 'Todas',
    id: 'status',
    label: 'Status',
    options: [
      { label: 'Abertas', value: 'open' },
      { label: 'Concluídas', value: 'done' },
    ],
  },
]

test('no filter does not narrow', () => {
  expect(checklistFilterNarrows(undefined)).toBe(false)
})

test('no selected option does not narrow', () => {
  expect(
    checklistFilterNarrows({
      filters,
      filterValues: { status: [] },
      label: 'Filtrar',
    }),
  ).toBe(false)
})

test('a selected option narrows', () => {
  expect(
    checklistFilterNarrows({
      filters,
      filterValues: { status: ['open'] },
      label: 'Filtrar',
    }),
  ).toBe(true)
})

test('a sort alone does not narrow', () => {
  expect(
    checklistFilterNarrows({
      label: 'Ordenar',
      sortOptions: [
        { label: 'Recentes', value: 'newest' },
        { label: 'Antigas', value: 'oldest' },
      ],
      sortValue: 'oldest',
    }),
  ).toBe(false)
})
