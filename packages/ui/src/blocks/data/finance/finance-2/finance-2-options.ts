import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { Finance2Status } from './types'

export const finance2Statuses: readonly Finance2Status[] = [
  'settled',
  'pending',
  'refunded',
  'failed',
]

export const finance2StatusAppearance = defineStatusAppearance<Finance2Status>({
  failed: 'blocked',
  pending: 'todo',
  refunded: 'canceled',
  settled: 'done',
})
