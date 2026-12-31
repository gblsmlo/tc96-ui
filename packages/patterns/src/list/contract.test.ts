import {
  type ListContractVariant,
  listVariantNames,
} from '@tc96/core/contracts/list'
import { expect, expectTypeOf, test } from 'bun:test'
import { type ListVariant, listVariants } from './core'

test('the web row adds only grouped to the variants of the contract', () => {
  expect<readonly string[]>(listVariants).toEqual([
    ...listVariantNames,
    'grouped',
  ])
  expectTypeOf<ListVariant>().toEqualTypeOf<ListContractVariant | 'grouped'>()
})
