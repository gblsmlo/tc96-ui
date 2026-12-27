import {
  type RecordStatusContractName,
  type RecordStatusItemContractProps,
  type RecordStatusPartName,
  recordStatusNames,
  recordStatusPartNames,
} from '@tc96/core/contracts/status-list'
import { expect, expectTypeOf, test } from 'bun:test'
import * as composition from './composition'
import {
  type RecordStatus,
  type RecordStatusItemProps,
  recordStatuses,
} from './core'

test('the web list has the parts, the statuses and the props of the contract', () => {
  const webParts: Record<RecordStatusPartName, unknown> = composition
  for (const part of recordStatusPartNames)
    expect(typeof webParts[part]).toBe('function')
  expect<readonly string[]>(recordStatuses).toEqual(recordStatusNames)
  expectTypeOf<RecordStatus>().toEqualTypeOf<RecordStatusContractName>()
  expectTypeOf<RecordStatusItemContractProps>().toExtend<
    Omit<RecordStatusItemProps, 'title'>
  >()
})
