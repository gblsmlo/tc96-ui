import {
  type SearchInputContractProps,
  searchInputVariantNames,
} from '@tc96/core/contracts/search-input'
import { expect, expectTypeOf, test } from 'bun:test'
import type { SearchInputProps } from './components/search-input'
import { searchInputVariants } from './lib/variants'

test('the web field has the variants of the contract', () => {
  const looks = searchInputVariantNames.map((variant) =>
    searchInputVariants({ variant }),
  )
  expect(new Set(looks).size).toBe(searchInputVariantNames.length)
  expectTypeOf<SearchInputContractProps>().toExtend<SearchInputProps>()
})
