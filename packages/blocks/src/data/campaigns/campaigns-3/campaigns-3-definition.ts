import { propertyLabels, stateLabels } from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { campaignObjectiveLabels } from '../shared/campaigns-texts'
import {
  marketingCampaignObjectives,
  marketingCampaignPlatforms,
  marketingCampaignStatuses,
} from './campaigns-options'
import type { MarketingCampaign } from './types'

const columnLabels = {
  campaign: 'Campaign',
  platform: 'Platform',
  objective: 'Objective',
  status: propertyLabels.status,
  period: 'Period',
  budget: 'Budget',
  leads: 'Leads',
  contracts: 'Signed contracts',
}

const platformLabels = {
  google_ads: 'Google Ads',
  meta: 'Meta',
  other: 'Other',
  tiktok: 'TikTok',
}

const { 'app-promotion': appPromotion, ...objectiveLabels } =
  campaignObjectiveLabels

export const campaigns3Definition = defineCollection({
  key: 'campaigns-3',
  record: {
    type: collectionType<MarketingCampaign>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: {
    datatable: true,
    kanban: {
      groupBy: 'status',
      fields: [
        { id: 'platform' },
        { id: 'period' },
        { id: 'budget' },
        { id: 'leads' },
        { id: 'contracts' },
      ],
    },
  },
  views: { all: true, saved: true },
  columns: [
    { id: 'campaign', sort: 'campaign', size: 300, loading: 'title' },
    {
      id: 'platform',
      sort: 'platform',
      size: 140,
      hideable: true,
      loading: 'text',
    },
    {
      id: 'objective',
      sort: 'objective',
      size: 150,
      hideable: true,
      loading: 'text',
    },
    {
      id: 'status',
      sort: 'status',
      size: 140,
      hideable: true,
      loading: 'badge',
    },
    {
      id: 'period',
      sort: 'period',
      size: 220,
      hideable: true,
      loading: 'text',
    },
    { id: 'budget', size: 170, hideable: true, loading: 'text' },
    { id: 'leads', sort: 'leads', size: 80, hideable: true, loading: 'text' },
    {
      id: 'contracts',
      sort: 'contracts',
      size: 160,
      hideable: true,
      loading: 'text',
    },
  ],
  sorts: [
    'campaign',
    'platform',
    'objective',
    'status',
    'period',
    'leads',
    'contracts',
  ],
  filters: {
    status: { options: marketingCampaignStatuses, icon: 'status' },
    platform: { options: marketingCampaignPlatforms, icon: 'platform' },
    objective: { options: marketingCampaignObjectives, icon: 'objective' },
  },
  groupings: {
    status: {
      field: 'status',
      options: marketingCampaignStatuses,
      movable: true,
    },
    platform: { field: 'platform', options: marketingCampaignPlatforms },
  },
  groupLayouts: ['kanban'],
  actions: {
    open: { on: 'selection', icon: 'open', max: 1 },
    exportSelected: { on: 'selection', icon: 'export' },
    pause: { on: 'selection', icon: 'pause' },
    archive: { on: 'selection', icon: 'archive', tone: 'destructive' },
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
      platform: columnLabels.platform,
      objective: columnLabels.objective,
      status: columnLabels.status,
      period: columnLabels.period,
      leads: columnLabels.leads,
      contracts: columnLabels.contracts,
    },
    filters: {
      status: columnLabels.status,
      platform: columnLabels.platform,
      objective: columnLabels.objective,
    },
    options: {
      status: {
        draft: stateLabels.draft,
        active: stateLabels.active,
        paused: stateLabels.paused,
        ended: 'Ended',
        archived: 'Archived',
      },
      platform: platformLabels,
      objective: { ...objectiveLabels, app_promotion: appPromotion },
    },
    anyValue: { status: 'All', platform: 'All', objective: 'All' },
    groupings: {
      status: columnLabels.status,
      platform: columnLabels.platform,
    },
    actions: {
      open: 'Open campaign',
      exportSelected: 'Export',
      pause: 'Pause',
      archive: 'Archive',
    },
    views: { all: 'All campaigns' },
  },
  texts: {
    budgetPeriods: { daily: 'Daily', lifetime: 'Total' },
    create: 'New campaign',
    empty: 'No campaigns to show.',
    emptyColumn: 'No campaigns in this column.',
    emptyFiltered: 'No campaigns to show.',
    errorTitle: 'Could not load the campaigns',
    loading: 'Loading campaigns',
    noBudget: 'No budget',
    openPeriod: 'From {start}',
    openRecord: 'Open campaign {label}',
    pagination: 'Table pagination',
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
    title: 'Campaigns',
    toolbar: 'Campaign controls',
  },
})
