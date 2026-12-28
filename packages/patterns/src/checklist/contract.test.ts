import {
  type ChecklistContractItem,
  type ChecklistContractProps,
  type ChecklistContractVariant,
} from '@tc96/core/contracts/checklist'
import { expectTypeOf, test } from 'bun:test'
import type { ChecklistItem, ChecklistProps, ChecklistVariant } from './types'

test('the web checklist has the variants, the item and the props of the contract', () => {
  expectTypeOf<ChecklistVariant>().toEqualTypeOf<ChecklistContractVariant>()
  expectTypeOf<ChecklistContractItem>().toExtend<ChecklistItem>()
  expectTypeOf<ChecklistContractProps>().toExtend<
    Omit<ChecklistProps, 'items' | 'onItemMove' | 'onItemRename'>
  >()
})
