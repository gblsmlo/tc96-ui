import type {
  LegalClient,
  LegalContract,
  LegalDeadline,
  LegalFee,
  LegalMatter,
  LegalMatterPending,
  LegalMonitoring,
  LegalPublication,
} from '@tc96/blocks/data/legal/legal-1'
import {
  type CollectionResource,
  rankOf,
} from '../../shared/collection-resource.ts'
import { legal1DefinitionPtBr } from './legal-1-definition-texts.ts'
import { legal2DefinitionPtBr } from './legal-2-definition-texts.ts'
import { legal3DefinitionPtBr } from './legal-3-definition-texts.ts'
import { legal4DefinitionPtBr } from './legal-4-definition-texts.ts'
import { legal5DefinitionPtBr } from './legal-5-definition-texts.ts'
import { legal6DefinitionPtBr } from './legal-6-definition-texts.ts'
import { legal7DefinitionPtBr } from './legal-7-definition-texts.ts'
import {
  clients,
  contracts,
  deadlines,
  fees,
  firmClients,
  matterSavedViews,
  matters,
  monitorings,
  pendingMatterIds,
  phases,
  publications,
} from './legal.ts'
import { legalOwners } from './owners.ts'

const today = '2026-11-30'
const endOfWeek = '2026-12-06'
const signedInOwner = 'beatriz'

const ownerIds = legalOwners.map(({ id }) => id)
const phaseIds = phases.map(({ id }) => id)

const clientIds = ({ clients: names }: { readonly clients: string[] }) =>
  clients.filter(({ label }) => names.includes(label)).map(({ id }) => id)

export const mattersResource: CollectionResource<LegalMatter> = {
  countedViews: ['all', 'lawsuit', 'matter'],
  definition: legal1DefinitionPtBr,
  fields: {
    client: clientIds,
    phase: rankOf('phaseId', phaseIds),
    tags: 'tagIds',
  },
  groups: { kind: ['lawsuit', 'matter'], owner: ownerIds, stage: phaseIds },
  inView: ({ kind }, { view }) =>
    view === null || view === 'all' || kind === view,
  matches: ({ id }, filter, value) => {
    if (filter === 'pending')
      return pendingMatterIds[value as LegalMatterPending].includes(id)
    return filter === 'situation' ? value === 'all' : undefined
  },
  path: '/api/legal/matters',
  records: matters,
  views: matterSavedViews,
}

const closedDeadlines = new Set(['cancelled', 'done', 'filed', 'no_action'])

const deadlineViews: Readonly<
  Record<string, (deadline: LegalDeadline) => boolean>
> = {
  'awaiting-closure': ({ status }) => status === 'filed',
  mine: ({ ownerId }) => ownerId === signedInOwner,
  overdue: ({ fatalDate, status }) =>
    fatalDate !== null && fatalDate < today && !closedDeadlines.has(status),
  proposed: ({ status }) => status === 'proposed',
  today: ({ fatalDate }) => fatalDate === today,
  unassigned: ({ ownerId }) => ownerId === null,
  week: ({ fatalDate }) =>
    fatalDate !== null && fatalDate >= today && fatalDate <= endOfWeek,
}

export const deadlinesResource: CollectionResource<LegalDeadline> = {
  countedViews: ['all', 'overdue', 'proposed', 'unassigned'],
  definition: legal2DefinitionPtBr,
  fields: { client: clientIds },
  groups: { owner: ownerIds },
  inView: (deadline, { view }) =>
    deadlineViews[view ?? 'all']?.(deadline) ?? true,
  path: '/api/legal/deadlines',
  records: deadlines,
}

export const publicationsResource: CollectionResource<LegalPublication> = {
  definition: legal3DefinitionPtBr,
  inView: ({ lawsuitTitle }, { view }) =>
    view === null ||
    view === 'all' ||
    (lawsuitTitle !== null) === (view === 'linked'),
  path: '/api/legal/publications',
  records: publications,
}

export const monitoringsResource: CollectionResource<LegalMonitoring> = {
  countedViews: ['all', 'failed', 'unread'],
  definition: legal4DefinitionPtBr,
  fields: { client: clientIds, lastChecked: 'lastCheckedAt' },
  groups: { owner: ownerIds },
  inView: ({ state, unreadMovements }, { view }) => {
    if (view === 'failed') return state === 'failed'
    return view === 'unread' ? unreadMovements > 0 : true
  },
  path: '/api/legal/monitorings',
  records: monitorings,
}

export const contractsResource: CollectionResource<LegalContract> = {
  definition: legal5DefinitionPtBr,
  fields: { amount: 'amountCents', client: clientIds },
  groups: { owner: ownerIds },
  path: '/api/legal/contracts',
  records: contracts,
}

export const feesResource: CollectionResource<LegalFee> = {
  definition: legal6DefinitionPtBr,
  fields: { amount: 'amountCents', client: clientIds },
  groups: { owner: ownerIds },
  path: '/api/legal/fees',
  records: fees,
}

export const firmClientsResource: CollectionResource<LegalClient> = {
  definition: legal7DefinitionPtBr,
  fields: { since: 'clientSince' },
  groups: { owner: ownerIds },
  inView: ({ kind }, { view }) =>
    view === null || view === 'all' || kind === view,
  path: '/api/legal/clients',
  records: firmClients,
}
