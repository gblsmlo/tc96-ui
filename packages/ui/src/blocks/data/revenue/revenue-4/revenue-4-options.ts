import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { Revenue4Health } from './types'

export const revenue4HealthOrder: readonly Revenue4Health[] = [
  'healthy',
  'watch',
  'atRisk',
]

export const revenue4HealthAppearance = defineStatusAppearance<Revenue4Health>({
  atRisk: 'blocked',
  healthy: 'done',
  watch: 'in-review',
})
