import type { CheckboxContractProps } from '@tc96/core/contracts/checkbox'
import { expect, expectTypeOf, test } from 'bun:test'
import { CheckboxCard } from './composition'
import type { CheckboxCardProps } from './core'

test('the web card takes the props of the checkbox contract', () => {
  expect(typeof CheckboxCard).toBe('function')
  expectTypeOf<CheckboxContractProps>().toExtend<
    Omit<CheckboxCardProps, 'title'>
  >()
})
