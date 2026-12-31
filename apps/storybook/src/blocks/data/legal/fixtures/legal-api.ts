import type {
  LegalClient,
  LegalContract,
  LegalDeadline,
  LegalFee,
  LegalMatter,
  LegalMonitoring,
  LegalPublication,
} from '@tc96/blocks/data/legal/legal-1'
import {
  type CollectionResource,
  rankOf,
} from '../../shared/collection-resource.ts'
import {
  clients,
  contracts,
  deadlines,
  fees,
  firmClients,
  matterSavedViews,
  matters,
  monitorings,
  phases,
  publications,
} from './legal.ts'
import { legalOwners } from './owners.ts'
import { legal1Definition } from '@tc96/blocks/data/legal/legal-1'
import { withTexts } from '@tc96/core/texts'
import {
  legal1Texts,
  legal2Texts,
  legal3Texts,
  legal4Texts,
  legal5Texts,
  legal6Texts,
  legal7Texts,
} from '@tc96/locales/pt-BR/blocks/data/legal'
import { legal2Definition } from '@tc96/blocks/data/legal/legal-2'
import { legal3Definition } from '@tc96/blocks/data/legal/legal-3'
import { legal4Definition } from '@tc96/blocks/data/legal/legal-4'
import { legal5Definition } from '@tc96/blocks/data/legal/legal-5'
import { legal6Definition } from '@tc96/blocks/data/legal/legal-6'
import { legal7Definition } from '@tc96/blocks/data/legal/legal-7'

const today = '2026-11-30'
const endOfWeek = '2026-12-06'
const signedInOwner = 'beatriz'

const ownerIds = legalOwners.map(({ id }) => id)
const phaseIds = phases.map(({ id }) => id)

const clientIds = ({ clients: names }: { readonly clients: string[] }) =>
  clients.filter(({ label }) => names.includes(label)).map(({ id }) => id)

export const mattersResource: CollectionResource<LegalMatter> = {
  countedViews: ['all', 'lawsuit', 'matter'],
  definition: withTexts(legal1Definition, legal1Texts),
  fields: {
    client: clientIds,
    phase: rankOf('phaseId', phaseIds),
    tags: 'tagIds',
  },
  groups: { kind: ['lawsuit', 'matter'], owner: ownerIds, stage: phaseIds },
  inView: ({ kind }, { view }) =>
    view === null || view === 'all' || kind === view,
  matches: (_matter, filter, value) =>
    filter === 'situation' ? value === 'all' : undefined,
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
  definition: withTexts(legal2Definition, legal2Texts),
  fields: { client: clientIds },
  groups: { owner: ownerIds },
  inView: (deadline, { view }) =>
    deadlineViews[view ?? 'all']?.(deadline) ?? true,
  path: '/api/legal/deadlines',
  records: deadlines,
}

export const publicationsResource: CollectionResource<LegalPublication> = {
  definition: withTexts(legal3Definition, legal3Texts),
  inView: ({ lawsuitTitle }, { view }) =>
    view === null ||
    view === 'all' ||
    (lawsuitTitle !== null) === (view === 'linked'),
  path: '/api/legal/publications',
  records: publications,
}

export const monitoringsResource: CollectionResource<LegalMonitoring> = {
  countedViews: ['all', 'failed', 'unread'],
  definition: withTexts(legal4Definition, legal4Texts),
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
  definition: withTexts(legal5Definition, legal5Texts),
  fields: { amount: 'amountCents', client: clientIds },
  groups: { owner: ownerIds },
  path: '/api/legal/contracts',
  records: contracts,
}

export const feesResource: CollectionResource<LegalFee> = {
  definition: withTexts(legal6Definition, legal6Texts),
  fields: { amount: 'amountCents', client: clientIds },
  groups: { owner: ownerIds },
  path: '/api/legal/fees',
  records: fees,
}

export const firmClientsResource: CollectionResource<LegalClient> = {
  definition: withTexts(legal7Definition, legal7Texts),
  fields: { since: 'clientSince' },
  groups: { owner: ownerIds },
  inView: ({ kind }, { view }) =>
    view === null || view === 'all' || kind === view,
  path: '/api/legal/clients',
  records: firmClients,
}
