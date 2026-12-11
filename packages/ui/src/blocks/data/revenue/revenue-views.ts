import { revenueRegionsView } from './revenue-regions-view'
import { revenueRenewalsView } from './revenue-renewals-view'

export const revenueViews = {
  regions: revenueRegionsView,
  renewals: revenueRenewalsView,
} as const
