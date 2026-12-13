import type { RevenueRegionsHealth } from './types'

export const revenueRegionsHealthOrder = [
  'healthy',
  'watch',
  'atRisk',
] as const satisfies readonly RevenueRegionsHealth[]
