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
import type { CrmContactsRecord, CrmContactsRelated } from './types'

const stageLabel = 'Stage'

export const crm1Definition = defineCollection({
  ...crmContactsBase,
  key: 'crm-contacts',
  record: {
    type: collectionType<CrmContactsRecord>(),
    key: 'id',
    label: 'name',
  },
  layouts: {
    datatable: true,
    kanban: {
      groupBy: 'stage',
      fields: [
        { id: 'email', interactive: true },
        { id: 'phone', interactive: true },
        { id: 'tags' },
      ],
    },
  },
  views: { all: true, items: crmContactsVariants, saved: true },
  columns: [
    { id: 'name', size: 240, loading: 'title' },
    { id: 'kind', size: 120, loading: 'text' },
    { id: 'stage', size: 170, loading: 'badge' },
    { id: 'email', size: 250, loading: 'text', icon: 'email' },
    { id: 'phone', size: 190, loading: 'text', icon: 'phone' },
    { id: 'document', size: 220, loading: 'text' },
    { id: 'tags', size: 110, loading: 'badge', icon: 'tags' },
  ],
  filters: {
    stage: { options: 'stages', icon: 'stage' },
    ...crmContactsBase.filters,
  },
  groupings: {
    stage: {
      field: 'stageId',
      options: 'stages',
      movable: true,
      moveWhen: { archived: false },
    },
  },
  actions: {
    archive: {
      ...crmContactsArchiveActions.archive,
      on: ['row', 'selection'],
    },
    unarchive: {
      ...crmContactsArchiveActions.unarchive,
      on: ['row', 'selection'],
    },
  },
  edits: ['stageId', 'ownerId'],
  events: {
    createRelated: collectionType<CrmContactsRelated>(),
    viewRelated: collectionType<CrmContactsRelated>(),
  },
  defaults: { pageSize: 20, sort: { id: 'name', direction: 'asc' } },
  labels: {
    ...crmContactsLabels,
    columns: {
      name: 'Name',
      kind: 'Type',
      stage: stageLabel,
      email: 'Email',
      phone: 'Phone',
      document: 'CPF or CNPJ',
      tags: crmContactsLabels.filters.tags,
    },
    filters: { stage: stageLabel, ...crmContactsLabels.filters },
    anyValue: { stage: 'All', ...crmContactsLabels.anyValue },
    groupings: { stage: stageLabel },
    views: { all: 'All contacts', ...crmContactsLabels.views },
    actions: { archive: 'Archive', unarchive: 'Unarchive' },
  },
  texts: {
    ...crmContactsTexts,
    comments: 'Comments of {label}: {count}',
    company: 'Company',
    copyDocument: 'Copy document',
    copyEmail: 'Copy email',
    copyPhone: 'Copy phone',
    create: 'New record',
    createComment: 'Create comment',
    createDocument: 'Create document',
    createTask: 'Create task',
    documents: 'Documents of {label}: {count}',
    empty: 'No contacts yet.',
    emptyColumn: 'No contacts in this stage.',
    emptyFiltered: 'No contacts match these filters.',
    errorTitle: 'Could not list the contacts',
    loading: 'Loading contacts',
    noDocument: 'No document',
    noEmail: 'No email',
    noOwner: 'No owner',
    noStage: 'No stage',
    noTags: 'No tags',
    owner: 'Owner',
    pagination: 'Contacts pagination',
    person: 'Person',
    selectAll: 'Select all contacts',
    selectionActions: 'Actions for the selected contacts',
    tasks: 'Tasks of {label}: {count}',
    title: 'Contacts',
    toolbar: 'Contact controls',
    viewComments: 'View all comments',
    viewDocuments: 'View all documents',
    viewTasks: 'View all tasks',
  },
})
