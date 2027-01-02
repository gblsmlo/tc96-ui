import {
  type RecordGroupContractProps,
  type RecordGroupContractVariant,
  type RecordGroupPartName,
  type RecordGroupRowContractProps,
  recordGroupPartNames,
} from '@tc96/core/contracts/record-group'
import { expect, expectTypeOf, test } from 'bun:test'
import * as composition from './composition'
import type {
  RecordGroupProps,
  RecordGroupRowProps,
  RecordGroupVariant,
} from './core'

test('the web group exports the parts and takes the props of the contract', () => {
  const webParts: Record<RecordGroupPartName, unknown> = composition
  for (const part of recordGroupPartNames)
    expect(typeof webParts[part]).toBe('function')
  expectTypeOf<RecordGroupVariant>().toEqualTypeOf<RecordGroupContractVariant>()
  expectTypeOf<RecordGroupContractProps>().toExtend<RecordGroupProps>()
  expectTypeOf<RecordGroupRowContractProps>().toExtend<
    Omit<RecordGroupRowProps, 'label'>
  >()
})
