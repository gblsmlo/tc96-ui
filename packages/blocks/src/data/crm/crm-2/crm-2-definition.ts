import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  crmContactsArchiveActions,
  crmContactsBase,
  crmContactsLabels,
  crmContactsTexts,
} from '../shared/crm-contacts-base'
import { crmContactsVariants } from '../shared/crm-contacts-options'
import type { CrmContactsCompany } from '../shared/types'

export const crm2Definition = defineCollection({
  ...crmContactsBase,
  key: 'crm-companies',
  record: {
    type: collectionType<CrmContactsCompany>(),
    key: 'id',
    label: 'name',
  },
  layouts: {
    list: {
      fields: [
        { id: 'phone', width: 'w-40' },
        { id: 'tags', width: 'w-20' },
      ],
    },
    datatable: true,
  },
  views: { items: crmContactsVariants, saved: true },
  events: { search: collectionType<string>() },
  columns: [
    { id: 'name', size: 280, loading: 'title' },
    { id: 'phone', size: 200, loading: 'text' },
    { id: 'document', size: 220, loading: 'text' },
    { id: 'sector', size: 180, loading: 'badge' },
    { id: 'tags', size: 220, loading: 'badge' },
  ],
  actions: {
    sector: { on: 'selection', choices: 'sectors', icon: 'sector' },
    ...crmContactsArchiveActions,
  },
  defaults: {
    pageSize: 20,
    view: 'companies',
    sort: { id: 'name', direction: 'asc' },
  },
  labels: {
    ...crmContactsLabels,
    columns: {
      name: 'Company',
      phone: 'Phone',
      document: 'CNPJ',
      sector: 'Industry',
      tags: crmContactsLabels.filters.tags,
    },
    actions: {
      sector: 'Set industry',
      archive: 'Archive',
      unarchive: 'Unarchive',
    },
  },
  texts: {
    ...crmContactsTexts,
    create: 'New company',
    empty: 'No companies yet.',
    emptyFiltered: 'No companies match these filters.',
    errorTitle: 'Could not list the companies',
    loading: 'Loading companies',
    noDocument: 'No CNPJ',
    noSector: 'No industry',
    pagination: 'Companies pagination',
    search: 'Search companies',
    selectAll: 'Select all companies',
    selectionActions: 'Actions for the selected companies',
    title: 'Companies',
    toolbar: 'Company controls',
  },
})
