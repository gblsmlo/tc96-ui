import type { CrmContactsCompany } from '@tc96/blocks/data/crm/crm-1'
import type {
  CrmContactsRecord,
  CrmContactsRelated,
} from '@tc96/blocks/data/crm/crm-1'
import type { CrmLead } from '@tc96/blocks/data/crm/crm-3'
import { http, HttpResponse } from 'msw'
import { includesValue } from '../../shared/query-screen.tsx'
import {
  contactCountsOf,
  contactInView,
  contactMatches,
  contacts,
} from './crm-1-contacts.ts'
import { companies, leads, stageValuesOf } from './crm.ts'

/** The part of the state of a collection that chooses its records. */
export interface CrmQuery {
  readonly filters: Readonly<Record<string, unknown>>
  readonly page: number
  /** `null` asks for every record, as a board does. */
  readonly pageSize: number | null
  readonly search: string
  readonly sort: {
    readonly direction: 'asc' | 'desc'
    readonly id: string
  } | null
  readonly view: string | null
}

export interface CrmPage<TRecord> {
  readonly counts: Readonly<Record<string, number>>
  readonly pageCount: number
  readonly records: readonly TRecord[]
  readonly stageValues?: Readonly<Record<string, number>>
  readonly total: number
}

export interface CrmAction {
  readonly action?: string
  readonly choice?: string
  readonly event?: string
  readonly field?: string
  readonly groupBy?: string
  readonly id?: string
  readonly ids?: readonly string[]
  readonly payload?: unknown
  readonly to?: string | null
  readonly type: string
  readonly value?: unknown
}

interface CrmRecord {
  readonly archived: boolean
  readonly id: string
}

export interface CrmResource<TRecord extends CrmRecord> {
  readonly countsOf: (records: readonly TRecord[]) => Record<string, number>
  /** Whether a record belongs on the screen before its filters. */
  readonly inView: (record: TRecord, query: CrmQuery) => boolean
  /** Whether a record passes one filter that is set. */
  readonly matches: (record: TRecord, filter: string, value: unknown) => boolean
  readonly path: string
  readonly records: readonly TRecord[]
  /** The record after an action that names it, or the same record. */
  readonly reduce: (record: TRecord, action: CrmAction) => TRecord
  readonly sortValue: (record: TRecord, sort: string) => number | string
  readonly stageValuesOf?: (
    records: readonly TRecord[],
  ) => Record<string, number>
}

const isSet = (value: unknown) =>
  value !== null &&
  value !== undefined &&
  !(Array.isArray(value) && value.length === 0)

function pageOf<TRecord extends CrmRecord>(
  resource: CrmResource<TRecord>,
  records: readonly TRecord[],
  query: CrmQuery,
): CrmPage<TRecord> {
  const { filters, page, pageSize, sort } = query
  const found = records.filter(
    (record) =>
      resource.inView(record, query) &&
      Object.entries(filters).every(
        ([filter, value]) =>
          !isSet(value) || resource.matches(record, filter, value),
      ),
  )
  if (sort) {
    found.sort((a, b) => {
      const x = resource.sortValue(a, sort.id)
      const y = resource.sortValue(b, sort.id)
      const order =
        typeof x === 'string' && typeof y === 'string'
          ? x.localeCompare(y, 'pt-BR')
          : Number(x) - Number(y)
      return sort.direction === 'asc' ? order : -order
    })
  }
  const size = pageSize ?? Math.max(1, found.length)
  return {
    counts: resource.countsOf(records),
    pageCount: Math.max(1, Math.ceil(found.length / size)),
    records: found.slice((page - 1) * size, page * size),
    stageValues: resource.stageValuesOf?.(found),
    total: found.length,
  }
}

/** The endpoints of a resource, over a copy of its records that lives as long as the story. */
export function crmHandlers<TRecord extends CrmRecord>(
  resource: CrmResource<TRecord>,
) {
  let stored = resource.records
  return [
    http.get(resource.path, ({ request }) => {
      const query = new URL(request.url).searchParams.get('query')
      return HttpResponse.json(
        pageOf(resource, stored, JSON.parse(query ?? '{}') as CrmQuery),
      )
    }),
    http.post(`${resource.path}/actions`, async ({ request }) => {
      const action = (await request.json()) as CrmAction
      stored = stored.map((record) => resource.reduce(record, action))
      return new HttpResponse(null, { status: 204 })
    }),
  ]
}

const groupFields: Readonly<Record<string, string>> = {
  origin: 'origin',
  owner: 'ownerId',
  sector: 'sectorId',
  stage: 'stageId',
}

/** What every resource does with an edit, a drop and a bulk action. */
function reduceRecord<TRecord extends CrmRecord>(
  record: TRecord,
  { action, choice, field, groupBy, id, ids, to, type, value }: CrmAction,
): TRecord {
  if (type === 'edit' && field && id === record.id)
    return { ...record, [field]: value }
  if (type === 'move' && id === record.id)
    return { ...record, [groupFields[groupBy ?? ''] ?? '']: to }
  if (type === 'run' && action && ids?.includes(record.id)) {
    if (action === 'archive') return { ...record, archived: true }
    if (action === 'unarchive') return { ...record, archived: false }
    return { ...record, [groupFields[action] ?? action]: choice }
  }
  return record
}

export const contactsResource: CrmResource<CrmContactsRecord> = {
  countsOf: contactCountsOf,
  inView: contactInView,
  matches: contactMatches,
  path: '/api/crm/contacts',
  records: contacts,
  reduce: (contact, action) => {
    if (action.event !== 'createRelated') return reduceRecord(contact, action)
    const { id, kind } = action.payload as CrmContactsRelated
    if (id !== contact.id) return contact
    const { relatedCounts } = contact
    return {
      ...contact,
      relatedCounts: { ...relatedCounts, [kind]: relatedCounts[kind] + 1 },
    }
  },
  sortValue: (contact, sort) => (sort === 'name' ? contact.name : contact.id),
}

const archivedInView = (record: CrmRecord, { filters }: CrmQuery) =>
  !record.archived || Boolean(filters.archived)

const plain = (text: string) =>
  text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export const companiesResource: CrmResource<CrmContactsCompany> = {
  countsOf: (records) => ({
    companies: records.filter((company) => !company.archived).length,
  }),
  inView: (company, query) =>
    archivedInView(company, query) &&
    plain(company.name).includes(plain(query.search)),
  matches: (company, filter, value) => {
    if (filter === 'archived') return value === 'include' || company.archived
    if (filter === 'tags')
      return company.tagIds.some((tag) => includesValue(value, tag))
    return true
  },
  path: '/api/crm/companies',
  records: companies,
  reduce: reduceRecord,
  sortValue: (company, sort) => (sort === 'name' ? company.name : company.id),
}

export const leadsResource: CrmResource<CrmLead> = {
  countsOf: (records) => ({
    all: records.filter((lead) => !lead.archived && lead.status === 'open')
      .length,
  }),
  inView: (lead, query) =>
    archivedInView(lead, query) &&
    (lead.status === 'open' || Boolean(query.filters.archived)),
  matches: (lead, filter, value) => {
    if (filter === 'archived') return value === 'include' || lead.archived
    if (filter === 'tags')
      return lead.tagIds.some((tag) => includesValue(value, tag))
    if (filter === 'owner') return includesValue(value, lead.ownerId)
    if (filter === 'origin') return includesValue(value, lead.origin)
    return includesValue(value, lead.stageId)
  },
  path: '/api/crm/leads',
  records: leads,
  reduce: reduceRecord,
  sortValue: (lead, sort) => {
    if (sort === 'value') return lead.valueCents ?? -1
    if (sort === 'next-action') return lead.nextActionAt ?? '9999'
    return lead.id
  },
  stageValuesOf,
}
