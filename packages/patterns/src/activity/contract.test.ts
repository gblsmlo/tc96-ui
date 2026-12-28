import {
  type ActivityCommentContractProps,
  type ActivityCommentContractVariant,
  type ActivityGroupContractProps,
  type ActivityItemContractProps,
  type ActivityPartName,
  type ActivitySentenceContractProps,
  activityPartNames,
} from '@tc96/core/contracts/activity'
import { expect, expectTypeOf, test } from 'bun:test'
import * as composition from './composition'
import type {
  ActivityCommentProps,
  ActivityCommentVariant,
  ActivityGroupProps,
  ActivityItemProps,
  ActivitySentenceProps,
} from './core'

test('the web feed has the parts and the props of the contract', () => {
  const webParts: Record<ActivityPartName, unknown> = composition
  for (const part of activityPartNames)
    expect(typeof webParts[part]).toBe('function')
  expectTypeOf<ActivityCommentVariant>().toEqualTypeOf<ActivityCommentContractVariant>()
  expectTypeOf<ActivityGroupContractProps>().toExtend<ActivityGroupProps>()
  expectTypeOf<ActivityItemContractProps>().toExtend<
    Omit<ActivityItemProps, 'kind'>
  >()
  expectTypeOf<ActivitySentenceContractProps>().toExtend<ActivitySentenceProps>()
  expectTypeOf<ActivityCommentContractProps>().toExtend<ActivityCommentProps>()
})
