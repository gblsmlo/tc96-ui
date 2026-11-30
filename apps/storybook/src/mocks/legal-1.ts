import type { Legal1Context } from '@tc96/ui/blocks/data/legal/legal-1'
import { HttpResponse, http } from 'msw'
import {
  contracts,
  deadlineCounts,
  deadlines,
  fees,
  firmClients,
  matterCounts,
  matterSavedViews,
  matters,
  publications,
} from '../blocks/data/legal/fixtures/legal-1.ts'
import { apiUrl } from './api.ts'
import { legalSavedViewsHandlers } from './legal-saved-views.ts'

interface LegalRecord {
  id: string
  kind?: string | null
  lawsuitTitle?: string | null
  ownerId?: string | null
  phaseId?: string
  status?: string
  title: string
}

export interface Legal1Page<TRecord> {
  counts?: Partial<Record<string, number>>
  items: TRecord[]
  total: number
}

const sources: Record<
  Legal1Context,
  { counts?: Partial<Record<string, number>>; items: readonly LegalRecord[] }
> = {
  clients: { items: firmClients },
  contracts: { items: contracts },
  deadlines: { counts: deadlineCounts, items: deadlines },
  fees: { items: fees },
  matters: { counts: matterCounts, items: matters },
  publications: { items: publications },
}

export const legal1Path = (context: Legal1Context) =>
  `/data/legal/legal-1/${context}`

const kindViews = ['company', 'lawsuit', 'matter', 'person']

const inView = (item: LegalRecord, view: string) => {
  if (view === 'all') return true
  if (view === 'linked') return item.lawsuitTitle !== null
  if (view === 'unlinked') return item.lawsuitTitle === null
  if (view === 'unassigned') return item.ownerId === null
  if (view === 'overdue') return item.status === 'missed'
  if (view === 'proposed') return item.status === 'proposed'
  if (kindViews.includes(view)) return item.kind === view
  return true
}

const pageOf = (context: Legal1Context, url: URL) => {
  const source = sources[context]
  const view = url.searchParams.get('view') ?? 'all'
  const ownerId = url.searchParams.get('ownerId')
  const stageIds = url.searchParams.getAll('stageId')
  const page = Number(url.searchParams.get('page') ?? 1)
  const limit = Number(url.searchParams.get('limit') ?? 25)
  const matching = source.items.filter(
    (item) =>
      inView(item, view) &&
      (!ownerId || item.ownerId === ownerId) &&
      (stageIds.length === 0 ||
        stageIds.includes(item.phaseId ?? item.status ?? '')),
  )
  return {
    counts: source.counts,
    items: matching.slice((page - 1) * limit, page * limit),
    total: matching.length,
  }
}

export const legal1Handlers = {
  loaded: (context: Legal1Context) =>
    http.get(apiUrl(legal1Path(context)), ({ request }) =>
      HttpResponse.json(pageOf(context, new URL(request.url))),
    ),
  savedViews: () =>
    legalSavedViewsHandlers('legal-1-matters', matterSavedViews),
}
