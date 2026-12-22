import type {
  RevenueRenewalsRisk,
  RevenueRenewalsSegment,
  RevenueRenewalsStage,
} from './types'

export const revenueRenewalsStages = [
  'preparing',
  'commercial-review',
  'legal-review',
  'signed',
] as const satisfies readonly RevenueRenewalsStage[]

export const revenueRenewalsRisks = [
  'critical',
  'high',
  'medium',
  'low',
] as const satisfies readonly RevenueRenewalsRisk[]

export const revenueRenewalsSegments = [
  'enterprise',
  'mid-market',
  'scale',
] as const satisfies readonly RevenueRenewalsSegment[]
