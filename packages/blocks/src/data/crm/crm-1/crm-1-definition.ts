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
import type { CrmContactsPerson } from '../shared/types'

export const crm1Definition = defineCollection({
  ...crmContactsBase,
  key: 'crm-people',
  record: {
    type: collectionType<CrmContactsPerson>(),
    key: 'id',
    label: 'name',
  },
  columns: [
    { id: 'name', size: 280, loading: 'title' },
    { id: 'email', size: 260, loading: 'text' },
    { id: 'phone', size: 200, loading: 'text' },
    { id: 'document', size: 220, loading: 'text' },
    { id: 'tags', size: 220, loading: 'badge' },
  ],
  actions: crmContactsArchiveActions,
  defaults: {
    pageSize: 20,
    view: 'people',
    sort: { id: 'name', direction: 'asc' },
  },
  labels: {
    ...crmContactsLabels,
    columns: {
      name: 'Person',
      email: 'Email',
      phone: 'Phone',
      document: 'CPF',
      tags: crmContactsLabels.filters.tags,
    },
    actions: { archive: 'Archive', unarchive: 'Unarchive' },
  },
  texts: {
    ...crmContactsTexts,
    copyEmail: 'Copy email',
    create: 'New person',
    empty: 'No people yet.',
    emptyFiltered: 'No people match these filters.',
    errorTitle: 'Could not list the people',
    loading: 'Loading people',
    noDocument: 'No CPF',
    noEmail: 'No email',
    pagination: 'People pagination',
    search: 'Search people',
    selectAll: 'Select all people',
    selectionActions: 'Actions for the selected people',
    title: 'People',
    toolbar: 'People controls',
  },
})
