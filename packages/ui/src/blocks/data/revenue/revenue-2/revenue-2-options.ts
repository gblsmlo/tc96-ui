import {
  definePriorityAppearance,
  defineStatusAppearance,
} from '@tc96/ui/lib/vocabulary'
import type { Revenue2Risk, Revenue2Stage } from './types'

export const revenue2Stages: readonly Revenue2Stage[] = [
  'preparing',
  'commercial-review',
  'legal-review',
  'signed',
]

export const revenue2Risks: readonly Revenue2Risk[] = [
  'critical',
  'high',
  'medium',
  'low',
]

export const revenue2StageAppearance = defineStatusAppearance<Revenue2Stage>({
  'commercial-review': 'in-review',
  'legal-review': 'in-review',
  preparing: 'todo',
  signed: 'done',
})

export const revenue2RiskAppearance = definePriorityAppearance<Revenue2Risk>({
  critical: 'urgent',
  high: 'high',
  low: 'low',
  medium: 'medium',
})
