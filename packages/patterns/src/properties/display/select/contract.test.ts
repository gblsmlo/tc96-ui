import type { SelectPropertyContractProps } from '@tc96/core/contracts/select-property'
import { expect, expectTypeOf, test } from 'bun:test'
import { SelectProperty, type SelectPropertyProps } from './select-property'

test('the web select property takes the props of the contract', () => {
  expect(typeof SelectProperty).toBe('function')
  expectTypeOf<SelectPropertyContractProps>().toExtend<
    Pick<SelectPropertyProps, keyof SelectPropertyContractProps>
  >()
})
