import { revenueRegionsDefinition } from './revenue-regions-definition'
import { revenueRenewalsDefinition } from './revenue-renewals-definition'

export const revenueViews = {
  regions: revenueRegionsDefinition,
  renewals: revenueRenewalsDefinition,
} as const
