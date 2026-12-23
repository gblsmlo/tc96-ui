import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { marketingStatuses } from './marketing-options'
import type { MarketingCampaign } from './types'

const columnLabels = {
  campaign: 'Campaign',
  status: 'Status',
  spend: 'Spend',
  conversions: 'Conversions',
  trend: 'Trend',
  cpa: 'CPA',
  roas: 'ROAS',
  newBuyers: 'New buyers',
}

export const marketing1Definition = defineCollection({
  key: 'marketing',
  record: {
    type: collectionType<MarketingCampaign>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'campaign', size: 300, loading: 'title' },
    { id: 'status', size: 150, hideable: true, loading: 'badge' },
    { id: 'spend', size: 170, align: 'end', hideable: true, loading: 'text' },
    {
      id: 'conversions',
      size: 140,
      align: 'end',
      hideable: true,
      loading: 'text',
    },
    { id: 'trend', size: 130, hideable: true, loading: 'text' },
    { id: 'cpa', size: 130, align: 'end', hideable: true, loading: 'text' },
    { id: 'roas', size: 170, hideable: true, loading: 'text' },
    { id: 'newBuyers', size: 190, hideable: true, loading: 'text' },
  ],
  sorts: [
    'campaign',
    'status',
    'spend',
    'conversions',
    'cpa',
    'roas',
    'newBuyers',
  ],
  filters: { status: { options: marketingStatuses, icon: 'status' } },
  actions: {
    open: { on: 'row' },
    duplicate: { on: 'row' },
    pause: { on: 'row', tone: 'destructive' },
  },
  events: {
    export: collectionType<null>(),
    search: collectionType<string>(),
  },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  density: true,
  labels: {
    columns: columnLabels,
    sorts: {
      campaign: columnLabels.campaign,
      status: columnLabels.status,
      spend: columnLabels.spend,
      conversions: columnLabels.conversions,
      cpa: columnLabels.cpa,
      roas: columnLabels.roas,
      newBuyers: columnLabels.newBuyers,
    },
    filters: { status: columnLabels.status },
    options: {
      status: {
        active: 'Active',
        learning: 'Learning',
        paused: 'Paused',
        ended: 'Ended',
      },
    },
    anyValue: { status: 'All' },
    actions: {
      open: 'Open campaign',
      duplicate: 'Duplicate',
      pause: 'Pause',
    },
  },
  texts: {
    channels: {
      display: 'Display',
      email: 'Email',
      search: 'Search',
      social: 'Social',
      video: 'Video',
    },
    create: 'New campaign',
    delta: {
      down: {
        favorable: 'Favorable drop of',
        unfavorable: 'Unfavorable drop of',
      },
      flat: 'No change',
      up: {
        favorable: 'Favorable rise of',
        unfavorable: 'Unfavorable rise of',
      },
    },
    empty: 'No campaigns to show.',
    emptyFiltered: 'No campaigns to show.',
    errorTitle: 'Could not load the campaigns',
    export: 'Export',
    loading: 'Loading campaigns',
    newBuyersShare: '{percent} new buyers',
    ofBudget: '{percent} of the budget',
    pagination: 'Table pagination',
    roasOfTarget: 'ROAS {value}, target {target}',
    search: 'Search campaigns',
    title: 'Campaign performance',
    toolbar: 'Campaign controls',
    trendSummary: 'Trend from {from} to {to} in the period',
  },
})
