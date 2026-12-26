import type {
  CrmContactsRecord,
  CrmContactsStage,
} from '@tc96/blocks/data/crm/crm-1'
import { includesValue } from '../../shared/query-screen.tsx'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'
import { companies, owners, people, tags } from './crm.ts'

export const contactStages: CrmContactsStage[] = [
  { id: 'lead', label: 'Lead', category: 'backlog' },
  { id: 'negociacao', label: 'Em negociação', category: 'in-progress' },
  { id: 'cliente', label: 'Cliente', category: 'done' },
  { id: 'inativo', label: 'Inativo', category: 'canceled' },
]

export const contactOwners = owners.map((owner) => ({
  ...owner,
  imageUrl: avatarUrl(owner.label),
}))

// The stage already says who is a client.
export const contactTags = tags.filter((tag) => tag.id !== 'cliente')

const stageOf: Readonly<Record<string, string>> = {
  'company-201': 'cliente',
  'company-202': 'cliente',
  'company-203': 'lead',
  'company-204': 'lead',
  'company-205': 'inativo',
  'company-206': 'cliente',
  'company-207': 'negociacao',
  'company-208': 'inativo',
  'company-209': 'cliente',
  'company-210': 'negociacao',
  'company-211': 'inativo',
  'company-212': 'cliente',
  'person-101': 'cliente',
  'person-102': 'cliente',
  'person-103': 'lead',
  'person-104': 'negociacao',
  'person-105': 'inativo',
  'person-106': 'cliente',
  'person-107': 'negociacao',
  'person-108': 'lead',
  'person-109': 'cliente',
  'person-110': 'inativo',
  'person-111': 'negociacao',
  'person-112': 'inativo',
}

const companyEmails: Readonly<Record<string, string>> = {
  'company-201': 'compras@moinhosantaclara.com.br',
  'company-202': 'comercial@transvale.com.br',
  'company-203': 'contato@clinicavidaplena.com.br',
  'company-205': 'financeiro@alicerce.com.br',
  'company-206': 'contato@campoverde.agr.br',
  'company-207': 'parcerias@nuvemazul.com.br',
  'company-208': 'secretaria@colegiohorizonte.com.br',
  'company-209': 'atendimento@creditoserra.coop.br',
  'company-210': 'contato@martinscontabil.com.br',
  'company-211': 'gabinete@valealegre.gov.br',
  'company-212': 'propostas@limpabem.com.br',
}

const withoutClientTag = (tagIds: readonly string[]) =>
  tagIds.filter((id) => id !== 'cliente')

/** Fills a masked document with made-up digits, so a copy takes a whole number. */
const documentOf = (masked: string | null, id: string) =>
  masked?.replace(/•/g, (_, index: number) =>
    String((Number(id.slice(-3)) * 7 + index * index * 3 + index) % 10),
  ) ?? null

const cardOf = (id: string) => {
  const number = Number(id.slice(-3))
  return {
    ownerId: contactOwners[number % contactOwners.length]?.id ?? null,
    relatedCounts: {
      comment: number % 5,
      document: number % 3,
      task: number % 4,
    },
  }
}

export const contacts: CrmContactsRecord[] = [
  ...people.map((person) => ({
    ...person,
    ...cardOf(person.id),
    document: documentOf(person.document, person.id),
    kind: 'person' as const,
    stageId: stageOf[person.id] ?? null,
    tagIds: withoutClientTag(person.tagIds),
  })),
  ...companies.map(({ sectorId: _sectorId, ...company }) => ({
    ...company,
    ...cardOf(company.id),
    document: documentOf(company.document, company.id),
    email: companyEmails[company.id] ?? null,
    kind: 'company' as const,
    stageId: stageOf[company.id] ?? null,
    tagIds: withoutClientTag(company.tagIds),
  })),
].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))

export function contactCountsOf(records: readonly CrmContactsRecord[]) {
  const listed = records.filter((contact) => !contact.archived)
  const people = listed.filter((contact) => contact.kind === 'person').length
  return { all: listed.length, companies: listed.length - people, people }
}

const kindOfView: Readonly<Record<string, CrmContactsRecord['kind']>> = {
  companies: 'company',
  people: 'person',
}

const leadOfStage: Readonly<Record<string, string>> = {
  cliente: 'won',
  inativo: 'lost',
}

export function contactInView(
  contact: CrmContactsRecord,
  {
    filters,
    view,
  }: Readonly<{
    filters: Readonly<Record<string, unknown>>
    view: string | null
  }>,
) {
  return (
    (view === null || contact.kind === kindOfView[view]) &&
    (!contact.archived || Boolean(filters.archived))
  )
}

export function contactMatches(
  contact: CrmContactsRecord,
  filter: string,
  value: unknown,
) {
  if (filter === 'archived') return value === 'include' || contact.archived
  if (filter === 'tags')
    return contact.tagIds.some((tag) => includesValue(value, tag))
  if (filter === 'lead')
    return includesValue(value, leadOfStage[contact.stageId ?? ''] ?? 'open')
  return includesValue(value, contact.stageId)
}
