import { collectionType } from '@tc96/patterns/collection/core'
import {
  crmContactsArchivedChoices,
  crmContactsLeadStatuses,
  crmContactsSorts,
  crmContactsVariants,
} from './crm-contacts-options'

export const crmContactsBase = {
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
  sorts: crmContactsSorts,
  filters: {
    archived: { options: crmContactsArchivedChoices, icon: 'archived' },
    tags: { options: 'tags', multiple: true, icon: 'tags' },
    lead: { options: crmContactsLeadStatuses, icon: 'lead' },
  },
  events: { search: collectionType<string>() },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
} as const

export const crmContactsLabels = {
  sorts: { name: 'Name', created: 'Creation' },
  filters: { archived: 'Archived', tags: 'Tags', lead: 'Leads' },
  options: {
    archived: { include: 'Include archived', only: 'Archived only' },
    lead: { open: 'Open', won: 'Won', lost: 'Lost' },
  },
  anyValue: { archived: 'Hide archived', lead: 'All leads' },
  views: { people: 'People', companies: 'Companies' },
} as const

export const crmContactsTexts = {
  archived: 'Archived',
  errorDescription: 'Check the search and the filters.',
  noPhone: 'No phone',
  savedViews: { savedViews: 'My views' },
  selectedCount: { one: '{count} selected', other: '{count} selected' },
  viewCount: { one: '{label}, {count} item', other: '{label}, {count} items' },
  viewList: 'Contacts',
} as const

export const crmContactsArchiveActions = {
  archive: { on: 'selection', icon: 'archive', when: { archived: false } },
  unarchive: { on: 'selection', icon: 'unarchive', when: { archived: true } },
} as const
