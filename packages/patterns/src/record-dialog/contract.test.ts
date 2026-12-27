import {
  type RecordDialogContractProps,
  type RecordDialogHeadlineContractProps,
  type RecordDialogPartName,
  recordDialogPartNames,
} from '@tc96/core/contracts/record-dialog'
import { expect, expectTypeOf, test } from 'bun:test'
import * as composition from './composition'
import type { RecordDialogHeadlineProps, RecordDialogProps } from './core'

test('the web dialog exports the parts and takes the props of the contract', () => {
  const webParts: Record<RecordDialogPartName, unknown> = composition
  for (const part of recordDialogPartNames)
    expect(typeof webParts[part]).toBe('function')
  expectTypeOf<RecordDialogContractProps>().toExtend<
    Pick<RecordDialogProps, keyof RecordDialogContractProps>
  >()
  expectTypeOf<RecordDialogHeadlineContractProps>().toExtend<RecordDialogHeadlineProps>()
})
