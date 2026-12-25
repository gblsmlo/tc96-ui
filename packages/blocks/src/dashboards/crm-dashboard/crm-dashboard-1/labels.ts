import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import type { CrmDashboard1Labels } from './types'

const joinCounts = (items: { count: string; label: string }[]) =>
  items.map((item) => `${item.label}: ${item.count}`).join('; ')

export const defaultCrmDashboard1Labels: CrmDashboard1Labels = {
  columnLeads: 'Leads',
  columnStage: propertyLabels.stage,
  columnValue: 'Value',
  conversionDetail: 'won among the closed',
  conversionLabel: 'Conversion',
  description: 'Open leads, wins, losses and reasons for the period.',
  emptyDescription:
    'The summary appears here as soon as there are leads in the funnel.',
  emptyTitle: 'No leads in the funnel',
  errorDescription: 'Try again in a moment.',
  errorTitle: 'Could not load the funnel summary',
  export: 'Export',
  funnelLabel: 'Open leads by stage',
  funnelSummary: joinCounts,
  funnelTitle: 'Funnel',
  funnelTotal: 'Open in the funnel',
  indicators: 'Indicators',
  leadCount: (count, formatted) =>
    count === 1 ? `${formatted} lead` : `${formatted} leads`,
  loading: 'Loading the funnel summary',
  lossesEmpty: 'No losses in the period.',
  lossesLabel: 'Leads lost by reason',
  lossesSummary: joinCounts,
  lossesTitle: 'Losses by reason',
  lostLabel: 'Lost in the period',
  noConversion: '—',
  openLabel: 'Open',
  period: 'Summary period',
  retry: 'Try again',
  title: 'Analytics',
  tooltip: (label, count) => `${label}: ${count}`,
  wonLabel: 'Won in the period',
}
