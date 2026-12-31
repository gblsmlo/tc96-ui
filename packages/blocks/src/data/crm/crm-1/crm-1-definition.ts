import { propertyLabels, stateLabels } from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  crmContactsArchivedChoices,
  crmContactsLeadStatuses,
  crmContactsSorts,
} from './crm-1-options'
import type { CrmContactsRecord } from './types'

export const crm1Definition = defineCollection({
  key: 'crm-people',
  record: {
    type: collectionType<CrmContactsRecord>(),
    key: 'id',
    label: 'name',
  },
  layouts: { datatable: true },
  views: { all: true, saved: true },
  sorts: crmContactsSorts,
  columns: [
    { id: 'name', sort: 'name', size: 220, loading: 'title' },
    { id: 'email', size: 240, loading: 'text', icon: 'email' },
    { id: 'company', size: 200, loading: 'text', icon: 'company' },
    { id: 'phone', size: 180, loading: 'text', icon: 'phone' },
    { id: 'jobTitle', size: 190, loading: 'text', icon: 'jobTitle' },
    { id: 'linkedin', size: 220, loading: 'text', icon: 'link' },
    { id: 'document', size: 180, loading: 'text' },
  ],
  filters: {
    archived: { options: crmContactsArchivedChoices, icon: 'archived' },
    tags: { options: 'tags', multiple: true, icon: 'tags' },
    lead: { options: crmContactsLeadStatuses, icon: 'lead' },
  },
  actions: {
    archive: {
      on: 'selection',
      icon: 'archive',
      when: { archived: false },
    },
    unarchive: {
      on: 'selection',
      icon: 'unarchive',
      when: { archived: true },
    },
  },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: { pageSize: 20, sort: { id: 'name', direction: 'asc' } },
  labels: {
    sorts: { name: 'Name', created: 'Creation' },
    columns: {
      name: 'Name',
      email: 'Email',
      company: 'Company',
      phone: 'Phone',
      jobTitle: 'Job title',
      linkedin: 'LinkedIn',
      document: 'CPF',
    },
    filters: {
      archived: 'Archived',
      tags: propertyLabels.tags,
      lead: 'Leads',
    },
    options: {
      archived: { include: 'Include archived', only: 'Archived only' },
      lead: {
        open: stateLabels.open,
        won: stateLabels.won,
        lost: stateLabels.lost,
      },
    },
    anyValue: { archived: 'Hide archived', lead: 'All leads' },
    views: { all: 'All people' },
    actions: { archive: 'Archive', unarchive: 'Unarchive' },
  },
  texts: {
    archived: 'Archived',
    copyDocument: 'Copy CPF',
    copyEmail: 'Copy email',
    copyLinkedin: 'Copy LinkedIn',
    copyPhone: 'Copy phone',
    create: 'New person',
    empty: 'No people yet.',
    emptyFiltered: 'No people match these filters.',
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not list the people',
    loading: 'Loading people',
    noCompany: 'No company',
    noDocument: 'No CPF',
    noEmail: 'No email',
    noJobTitle: 'No job title',
    noLinkedin: 'No LinkedIn',
    noPhone: 'No phone',
    pagination: 'People pagination',
    savedViews: { savedViews: 'My views' },
    selectAll: 'Select all people',
    selectedCount: { one: '{count} selected', other: '{count} selected' },
    selectionActions: 'Actions for the selected people',
    title: 'People',
    toolbar: 'People controls',
    viewCount: {
      one: '{label}, {count} person',
      other: '{label}, {count} people',
    },
    viewList: 'People',
  },
})
