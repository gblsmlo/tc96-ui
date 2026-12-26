import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  crmLeadsArchivedChoices,
  crmLeadsOrigins,
  crmLeadsSorts,
} from './crm-3-options'
import type { CrmLeadRow } from './types'

const fieldLabels = {
  stage: 'Stage',
  owner: 'Owner',
  origin: 'Source',
  tags: 'Tags',
} as const

export const crm3Definition = defineCollection({
  key: 'crm-leads',
  record: {
    type: collectionType<CrmLeadRow>(),
    key: 'id',
    label: 'title',
  },
  layouts: { kanban: { groupBy: 'stage' }, datatable: true },
  views: { all: true, saved: true },
  columns: [
    { id: 'title', size: 280, loading: 'text' },
    { id: 'contact', size: 220, loading: 'text' },
    { id: 'stage', size: 170, loading: 'badge' },
    { id: 'origin', size: 160, loading: 'text' },
    { id: 'owner', size: 170, loading: 'avatar' },
    { id: 'value', size: 140, loading: 'text', align: 'end' },
    { id: 'nextAction', size: 220, loading: 'text' },
    { id: 'nextActionAt', size: 140, loading: 'text' },
    { id: 'tags', size: 200, loading: 'badge' },
  ],
  sorts: crmLeadsSorts,
  filters: {
    stage: { options: 'stages', icon: 'stage' },
    owner: { options: 'owners', icon: 'owner' },
    origin: { options: crmLeadsOrigins, icon: 'origin' },
    tags: { options: 'tags', multiple: true, icon: 'tags' },
    archived: { options: crmLeadsArchivedChoices, icon: 'archived' },
  },
  groupings: {
    stage: {
      field: 'stageId',
      options: 'stageColumns',
      movable: true,
      moveWhen: { movable: true },
    },
    owner: { field: 'ownerId', options: 'ownerColumns' },
    origin: { field: 'origin', options: 'originColumns' },
  },
  actions: {
    stage: {
      on: 'selection',
      choices: 'stages',
      icon: 'move',
      when: { movable: true },
    },
    owner: {
      on: 'selection',
      choices: 'owners',
      icon: 'owner',
      when: { editable: true },
    },
    archive: {
      on: 'selection',
      icon: 'archive',
      when: { editable: true, archived: false },
    },
  },
  edits: ['stageId', 'origin', 'ownerId'],
  events: { createInStage: collectionType<string>() },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  defaults: { pageSize: 20, sort: { id: 'created', direction: 'desc' } },
  labels: {
    columns: {
      ...fieldLabels,
      title: 'Lead',
      contact: 'Contact',
      value: 'Amount',
      nextAction: 'Next action',
      nextActionAt: 'Due date',
    },
    sorts: {
      created: 'Creation',
      updated: 'Updated',
      'next-action': 'Next action',
      value: 'Amount',
    },
    filters: { ...fieldLabels, archived: 'Archived' },
    options: {
      origin: {
        referral: 'Referral',
        website: 'Website',
        'social-media': 'Social media',
        'paid-ads': 'Paid ads',
        event: 'Event',
        'existing-client': 'Current client',
        other: 'Other',
      },
      archived: { include: 'With archived', only: 'Archived only' },
    },
    anyValue: {
      stage: 'All',
      owner: 'All',
      origin: 'All',
      archived: 'Without archived',
    },
    groupings: {
      stage: fieldLabels.stage,
      owner: fieldLabels.owner,
      origin: fieldLabels.origin,
    },
    actions: {
      stage: 'Move to stage',
      owner: fieldLabels.owner,
      archive: 'Archive',
    },
    views: { all: 'All leads' },
  },
  texts: {
    boardHasMore:
      'Some stages show only the first leads. Filter or use the table to see the rest.',
    create: 'New lead',
    createInStage: 'New lead in {stage}',
    empty: 'No leads yet.',
    emptyColumn: 'No leads in this stage.',
    emptyFiltered: 'No leads match these filters.',
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not list the leads',
    layouts: { kanban: 'Board' },
    loading: 'Loading leads',
    noContact: '—',
    noDeadline: '—',
    noNextAction: 'No next action',
    noValue: 'No value',
    pagination: 'Leads pagination',
    savedViews: {
      create: 'Save view',
      modified: '{label} (edited)',
      savedViews: 'My views',
      search: 'Search views',
      searchPlaceholder: 'Search views...',
      update: 'Update “{label}”',
    },
    selectAll: 'Select all leads',
    selectedCount: {
      one: '{count} lead selected',
      other: '{count} leads selected',
    },
    selectionActions: 'Actions for the selected leads',
    title: 'Leads',
    toolbar: 'Lead controls',
    unassigned: 'No owner',
    viewCount: {
      one: '{label}, {count} lead',
      other: '{label}, {count} leads',
    },
    viewList: 'Views',
  },
})
