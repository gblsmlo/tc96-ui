import { stateLabels } from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  campaignMetricTexts,
  campaignObjectiveLabels,
  campaignObjectives,
} from '../shared/campaigns-texts'
import { campaignProviders, campaignStatuses } from './campaigns-options'
import type { Campaign } from './types'

const columnLabels = {
  campaign: 'Campaign',
  status: 'Status',
  objective: 'Objective',
  spend: 'Amount spent',
  impressions: 'Impressions',
  ctr: 'CTR',
  cpc: 'CPC',
  results: 'Results',
  costPerResult: 'Cost per result',
  trend: 'Trend',
  roas: 'ROAS',
  newBuyers: 'New buyers',
}

const providerLabels = { google: 'Google', meta: 'Meta', tiktok: 'TikTok' }

export const campaigns1Definition = defineCollection({
  key: 'campaigns',
  record: {
    type: collectionType<Campaign>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: {
    datatable: true,
    kanban: {
      groupBy: 'status',
      fields: [
        { id: 'objective' },
        { id: 'spend' },
        { id: 'results' },
        { id: 'costPerResult' },
        { id: 'roas' },
      ],
    },
  },
  views: { all: true, saved: true },
  columns: [
    { id: 'campaign', size: 300, loading: 'title' },
    { id: 'status', size: 180, hideable: true, loading: 'badge' },
    { id: 'objective', size: 160, hideable: true, loading: 'text' },
    { id: 'spend', size: 220, hideable: true, loading: 'text' },
    { id: 'impressions', size: 140, hideable: true, loading: 'text' },
    { id: 'ctr', size: 100, hideable: true, loading: 'text' },
    { id: 'cpc', size: 110, hideable: true, loading: 'text' },
    { id: 'results', size: 170, hideable: true, loading: 'text' },
    { id: 'costPerResult', size: 190, hideable: true, loading: 'text' },
    { id: 'roas', size: 170, hideable: true, loading: 'text' },
    { id: 'newBuyers', size: 190, hideable: true, loading: 'text' },
    { id: 'trend', size: 130, hideable: true, loading: 'text' },
  ],
  sorts: [
    'campaign',
    'status',
    'objective',
    'spend',
    'impressions',
    'ctr',
    'cpc',
    'results',
    'costPerResult',
    'roas',
    'newBuyers',
  ],
  filters: {
    status: { options: campaignStatuses, icon: 'status' },
    objective: { options: campaignObjectives, icon: 'objective' },
    provider: { options: campaignProviders, icon: 'provider' },
  },
  groupings: {
    status: { field: 'status', options: campaignStatuses, movable: true },
    provider: { field: 'provider', options: campaignProviders, movable: true },
  },
  groupLayouts: ['kanban'],
  actions: {
    open: { on: 'selection', icon: 'open', max: 1 },
    duplicate: { on: 'selection', icon: 'duplicate' },
    exportSelected: { on: 'selection', icon: 'export' },
    pause: { on: 'selection', icon: 'pause', tone: 'destructive' },
  },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: { pageSize: 20 },
  density: true,
  labels: {
    columns: columnLabels,
    sorts: {
      campaign: columnLabels.campaign,
      status: columnLabels.status,
      objective: columnLabels.objective,
      spend: columnLabels.spend,
      impressions: columnLabels.impressions,
      ctr: columnLabels.ctr,
      cpc: columnLabels.cpc,
      results: columnLabels.results,
      costPerResult: columnLabels.costPerResult,
      roas: columnLabels.roas,
      newBuyers: columnLabels.newBuyers,
    },
    filters: {
      status: columnLabels.status,
      objective: columnLabels.objective,
      provider: 'Provider',
    },
    options: {
      status: {
        active: 'Active',
        learning: 'Learning',
        paused: stateLabels.paused,
        ended: 'Ended',
      },
      objective: campaignObjectiveLabels,
      provider: providerLabels,
    },
    anyValue: { status: 'All', objective: 'All', provider: 'All' },
    groupings: {
      status: columnLabels.status,
      provider: 'Provider',
    },
    actions: {
      open: 'Open campaign',
      duplicate: 'Duplicate',
      exportSelected: 'Export',
      pause: 'Pause',
    },
    views: { all: 'All campaigns' },
  },
  texts: {
    ...campaignMetricTexts,
    create: 'New campaign',
    empty: 'No campaigns to show.',
    emptyColumn: 'No campaigns in this column.',
    emptyFiltered: 'No campaigns to show.',
    errorTitle: 'Could not load the campaigns',
    loading: 'Loading campaigns',
    objectives: campaignObjectiveLabels,
    openRecord: 'Open campaign {label}',
    pagination: 'Table pagination',
    providers: providerLabels,
    selectAll: 'Select all campaigns',
    selectedCount: {
      one: '{count} campaign selected',
      other: '{count} campaigns selected',
    },
    savedViews: {
      savedViews: 'My views',
      search: 'Search views',
      searchPlaceholder: 'Search views...',
    },
    selectionActions: 'Actions for the selected campaigns',
    title: 'Campaign performance',
    toolbar: 'Campaign controls',
    trendSummary: 'Trend from {from} to {to} in the period',
  },
})
