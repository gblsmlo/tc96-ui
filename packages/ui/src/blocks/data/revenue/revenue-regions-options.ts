import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { RevenueRegionsHealth } from './types'

export const revenueRegionsHealthOrder: readonly RevenueRegionsHealth[] = [
  'healthy',
  'watch',
  'atRisk',
]

export const revenueRegionsHealthAppearance =
  defineStatusAppearance<RevenueRegionsHealth>({
    atRisk: 'blocked',
    healthy: 'done',
    watch: 'in-review',
  })
