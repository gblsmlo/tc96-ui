import { expect, test } from 'bun:test'
import { defaultNavbarLabels, resolveNavbarLabels } from './core'

test('labels override only the texts that were passed', () => {
  expect(resolveNavbarLabels({ search: 'Procurar' })).toEqual({
    ...defaultNavbarLabels,
    search: 'Procurar',
  })
})

test('the overflow text agrees with the number of people', () => {
  expect([1, 2].map(defaultNavbarLabels.peopleOverflow)).toEqual([
    'Mais 1 pessoa',
    'Mais 2 pessoas',
  ])
})
