import { propertyLabels } from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { revenueRegionsHealthOrder } from './revenue-2-options'
import type { RevenueRegionsAccount } from './types'

export const revenue2Definition = defineCollection({
  key: 'revenue-regions',
  record: {
    type: collectionType<RevenueRegionsAccount>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'account', size: 280, loading: 'title' },
    { id: 'owner', size: 220, hideable: true, loading: 'avatar' },
    { id: 'health', size: 130, hideable: true, loading: 'badge' },
    { id: 'arr', size: 150, align: 'end', hideable: true, loading: 'text' },
    { id: 'nrr', size: 130, align: 'end', hideable: true, loading: 'text' },
    { id: 'renewal', size: 190, align: 'end', hideable: true, loading: 'text' },
  ],
  filters: { health: { options: revenueRegionsHealthOrder, icon: 'health' } },
  groupings: { region: { field: 'regionId', options: 'regions' } },
  events: {
    collapseGroups: collectionType<readonly string[]>(),
    export: collectionType<null>(),
    search: collectionType<string>(),
  },
  density: true,
  savePreference: true,
  defaults: { groupBy: 'region' },
  labels: {
    columns: {
      account: propertyLabels.account,
      owner: propertyLabels.owner,
      health: 'Health',
      arr: 'ARR',
      nrr: 'NRR',
      renewal: 'Renewal',
    },
    filters: { health: 'Health' },
    options: {
      health: { healthy: 'Healthy', watch: 'Attention', atRisk: 'At risk' },
    },
    anyValue: { health: 'All' },
    groupings: { region: 'Region' },
  },
  texts: {
    collapseAll: 'Collapse all',
    empty: 'No accounts to show.',
    emptyFiltered: 'No accounts match these filters.',
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not load the accounts',
    expandAll: 'Expand all',
    export: 'Export',
    loading: 'Loading accounts',
    nextRenewal: 'Next {date}',
    nrrDown: 'Shrinking',
    nrrUp: 'Growing',
    retry: 'Try again',
    search: 'Search accounts',
    title: 'Revenue by region',
    toolbar: 'Account controls',
  },
})
