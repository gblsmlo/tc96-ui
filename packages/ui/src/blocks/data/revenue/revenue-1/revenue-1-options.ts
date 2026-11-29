import {
  definePriorityAppearance,
  defineStatusAppearance,
} from '@tc96/ui/lib/vocabulary'
import type { Revenue1Risk, Revenue1Stage } from './types'

export const revenue1Stages: readonly Revenue1Stage[] = [
  'preparing',
  'commercial-review',
  'legal-review',
  'signed',
]

export const revenue1Risks: readonly Revenue1Risk[] = [
  'critical',
  'high',
  'medium',
  'low',
]

export const revenue1StageAppearance = defineStatusAppearance<Revenue1Stage>({
  'commercial-review': 'in-review',
  'legal-review': 'in-review',
  preparing: 'todo',
  signed: 'done',
})

export const revenue1RiskAppearance = definePriorityAppearance<Revenue1Risk>({
  critical: 'urgent',
  high: 'high',
  low: 'low',
  medium: 'medium',
})
