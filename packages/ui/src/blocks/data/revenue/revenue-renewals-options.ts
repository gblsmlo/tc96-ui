import {
  definePriorityAppearance,
  defineStatusAppearance,
} from '@tc96/ui/lib/vocabulary'
import type { RevenueRenewalsRisk, RevenueRenewalsStage } from './types'

export const revenueRenewalsStages: readonly RevenueRenewalsStage[] = [
  'preparing',
  'commercial-review',
  'legal-review',
  'signed',
]

export const revenueRenewalsRisks: readonly RevenueRenewalsRisk[] = [
  'critical',
  'high',
  'medium',
  'low',
]

export const revenueRenewalsStageAppearance =
  defineStatusAppearance<RevenueRenewalsStage>({
    'commercial-review': 'in-review',
    'legal-review': 'in-review',
    preparing: 'todo',
    signed: 'done',
  })

export const revenueRenewalsRiskAppearance =
  definePriorityAppearance<RevenueRenewalsRisk>({
    critical: 'urgent',
    high: 'high',
    low: 'low',
    medium: 'medium',
  })
