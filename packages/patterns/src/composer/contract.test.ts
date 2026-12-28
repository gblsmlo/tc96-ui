import type { ComposerContractProps } from '@tc96/core/contracts/composer'
import { expectTypeOf, test } from 'bun:test'
import type { ComposerProps } from './composer'

test('the web composer has the props of the contract', () => {
  expectTypeOf<ComposerContractProps>().toExtend<ComposerProps>()
})
