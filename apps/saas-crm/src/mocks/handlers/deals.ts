import type { CrmLead } from '@tc96/blocks/data/crm/crm-3'
import { http, HttpResponse } from 'msw/http'
import type { DealChange, NewDeal } from '../../api/deals.ts'
import { byArchived, listPage } from '../list-page.ts'
import { owners, stages, tags } from '../records/deals.ts'
import { store } from '../store.ts'

const rules = {
  filters: {
    origin: (deal: CrmLead) => [deal.origin],
    owner: (deal: CrmLead) => [deal.ownerId ?? 'none'],
    stage: (deal: CrmLead) => [deal.stageId],
    tags: (deal: CrmLead) => deal.tagIds,
  },
  sorts: {
    'next-action': (a: CrmLead, b: CrmLead) =>
      (a.nextActionAt ?? '~').localeCompare(b.nextActionAt ?? '~'),
    value: (a: CrmLead, b: CrmLead) =>
      (a.valueCents ?? 0) - (b.valueCents ?? 0),
  },
}

export const dealHandlers = [
  http.get('/api/deals', ({ request }) =>
    HttpResponse.json(
      listPage(byArchived(store.deals, request), request, rules),
    ),
  ),
  http.get('/api/deals/catalogs', () =>
    HttpResponse.json({ owners, stages, tags }),
  ),
  http.post('/api/deals', async ({ request }) => {
    const deal: CrmLead = {
      ...((await request.json()) as NewDeal),
      archived: false,
      contact: null,
      id: crypto.randomUUID(),
      nextActionAt: null,
      status: 'open',
      tagIds: [],
      valueCents: null,
    }
    store.deals.unshift(deal)
    return HttpResponse.json(deal, { status: 201 })
  }),
  http.patch('/api/deals/:id', async ({ params, request }) => {
    const deal = store.deals.find(({ id }) => id === params.id)
    if (!deal) return HttpResponse.json(null, { status: 404 })
    Object.assign(deal, (await request.json()) as DealChange['values'])
    return HttpResponse.json(deal)
  }),
]
