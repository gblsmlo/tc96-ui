import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { Revenue3Health } from './types'

export const revenue3HealthOrder: readonly Revenue3Health[] = [
  'healthy',
  'watch',
  'atRisk',
]

export const revenue3HealthAppearance = defineStatusAppearance<Revenue3Health>({
  atRisk: 'blocked',
  healthy: 'done',
  watch: 'in-review',
})
