import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { Finance1Status } from './types'

export const finance1Statuses: readonly Finance1Status[] = [
  'settled',
  'pending',
  'refunded',
  'failed',
]

export const finance1StatusAppearance = defineStatusAppearance<Finance1Status>({
  failed: 'blocked',
  pending: 'todo',
  refunded: 'canceled',
  settled: 'done',
})
