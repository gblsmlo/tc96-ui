import {
  type StatusBadgeContractStatus,
  statusBadgeStatusNames,
} from '@tc96/core/contracts/status-badge'
import { expect, expectTypeOf, test } from 'bun:test'
import { type StatusType, statusTypes } from './core'

test('the web badge has the statuses of the contract', () => {
  expect<readonly string[]>(statusTypes).toEqual(statusBadgeStatusNames)
  expectTypeOf<StatusType>().toEqualTypeOf<StatusBadgeContractStatus>()
})
