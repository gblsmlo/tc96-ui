import { propertyLabels } from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { crmCompaniesArchivedChoices, crmCompaniesSorts } from './crm-4-options'
import type { CrmCompaniesRecord } from './types'

const fieldLabels = { owner: propertyLabels.owner, sector: 'Industry' } as const

export const crm4Definition = defineCollection({
  key: 'crm-companies',
  record: {
    type: collectionType<CrmCompaniesRecord>(),
    key: 'id',
    label: 'name',
  },
  layouts: { datatable: true },
  views: { all: true, saved: true },
  sorts: crmCompaniesSorts,
  columns: [
    { id: 'name', sort: 'name', size: 240, loading: 'title' },
    { id: 'website', size: 200, loading: 'text', icon: 'link' },
    { id: 'owner', size: 170, loading: 'avatar', icon: 'owner' },
    { id: 'sector', size: 160, loading: 'text', icon: 'sector' },
    { id: 'phone', size: 180, loading: 'text', icon: 'phone' },
    { id: 'linkedin', size: 220, loading: 'text', icon: 'link' },
    { id: 'address', size: 190, loading: 'text', icon: 'address' },
    { id: 'document', size: 200, loading: 'text' },
  ],
  filters: {
    owner: { options: 'owners', icon: 'owner' },
    sector: { options: 'sectors', icon: 'sector' },
    tags: { options: 'tags', multiple: true, icon: 'tags' },
    archived: { options: crmCompaniesArchivedChoices, icon: 'archived' },
  },
  actions: {
    owner: {
      on: 'selection',
      choices: 'owners',
      icon: 'owner',
      when: { archived: false },
    },
    sector: {
      on: 'selection',
      choices: 'sectors',
      icon: 'sector',
      when: { archived: false },
    },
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
  edits: ['ownerId', 'sectorId'],
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: { pageSize: 20, sort: { id: 'name', direction: 'asc' } },
  labels: {
    sorts: { name: 'Name', created: 'Creation' },
    columns: {
      ...fieldLabels,
      name: 'Name',
      website: 'Website',
      phone: 'Phone',
      linkedin: 'LinkedIn',
      address: 'Address',
      document: 'CNPJ',
    },
    filters: {
      ...fieldLabels,
      tags: propertyLabels.tags,
      archived: 'Archived',
    },
    options: {
      archived: { include: 'Include archived', only: 'Archived only' },
    },
    anyValue: { owner: 'All', sector: 'All', archived: 'Hide archived' },
    views: { all: 'All companies' },
    actions: { ...fieldLabels, archive: 'Archive', unarchive: 'Unarchive' },
  },
  texts: {
    archived: 'Archived',
    copyDocument: 'Copy CNPJ',
    copyLinkedin: 'Copy LinkedIn',
    copyPhone: 'Copy phone',
    copyWebsite: 'Copy website',
    create: 'New company',
    empty: 'No companies yet.',
    emptyFiltered: 'No companies match these filters.',
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not list the companies',
    loading: 'Loading companies',
    noAddress: 'No address',
    noDocument: 'No CNPJ',
    noLinkedin: 'No LinkedIn',
    noPhone: 'No phone',
    noSector: 'No industry',
    noWebsite: 'No website',
    pagination: 'Companies pagination',
    savedViews: { savedViews: 'My views' },
    selectAll: 'Select all companies',
    selectedCount: { one: '{count} selected', other: '{count} selected' },
    selectionActions: 'Actions for the selected companies',
    title: 'Companies',
    toolbar: 'Company controls',
    unassigned: 'No owner',
    viewCount: {
      one: '{label}, {count} company',
      other: '{label}, {count} companies',
    },
    viewList: 'Companies',
  },
})
