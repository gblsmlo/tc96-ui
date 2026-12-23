import type {
  FinanceEntry,
  FinanceEntryView,
} from '@tc96/blocks/data/finance/finance-1'
import { http, HttpResponse } from 'msw/http'
import type { NewEntry } from '../../api/entries.ts'
import { listPage } from '../list-page.ts'
import { accounts, dialog, owners, summary } from '../records/entries.ts'
import { store } from '../store.ts'

const isUnsettled = ({ situation }: FinanceEntry) =>
  situation === 'open' || situation === 'overdue'

const inView: Record<FinanceEntryView, (entry: FinanceEntry) => boolean> = {
  all: () => true,
  payable: (entry) => entry.kind === 'expense' && isUnsettled(entry),
  receivable: (entry) =>
    (entry.kind === 'fee' || entry.kind === 'other_income') &&
    isUnsettled(entry),
}

const typeOf = ({ kind }: FinanceEntry) => {
  if (kind === 'transfer') return 'transfer'
  return kind === 'expense' || kind === 'client_money_out'
    ? 'expense'
    : 'income'
}

const byText =
  (textOf: (entry: FinanceEntry) => string | null | undefined) =>
  (a: FinanceEntry, b: FinanceEntry) =>
    (textOf(a) ?? '~').localeCompare(textOf(b) ?? '~', 'pt-BR')

const rules = {
  filters: {
    account: (entry: FinanceEntry) => [entry.accountId ?? 'none'],
    feeType: (entry: FinanceEntry) => [entry.feeType ?? 'none'],
    kind: (entry: FinanceEntry) => [entry.kind],
    owner: (entry: FinanceEntry) => [entry.ownerId ?? 'none'],
    stage: (entry: FinanceEntry) => [entry.situation],
    type: (entry: FinanceEntry) => [typeOf(entry)],
    view: (entry: FinanceEntry) =>
      Object.entries(inView)
        .filter(([, holds]) => holds(entry))
        .map(([view]) => view),
  },
  sorts: {
    amount: (a: FinanceEntry, b: FinanceEntry) => a.amountCents - b.amountCents,
    client: byText((entry) => entry.clientId),
    due: byText((entry) => entry.dueOn),
    updated: byText((entry) => entry.updatedAt),
  },
}

const countOf = (view: FinanceEntryView) =>
  store.entries.filter(inView[view]).length

export const entryHandlers = [
  http.get('/api/entries', ({ request }) =>
    HttpResponse.json({
      ...listPage(store.entries, request, rules),
      counts: {
        all: countOf('all'),
        payable: countOf('payable'),
        receivable: countOf('receivable'),
      },
    }),
  ),
  http.get('/api/entries/summary', () => HttpResponse.json(summary)),
  http.get('/api/entries/catalogs', () =>
    HttpResponse.json({ accounts, dialog, owners }),
  ),
  http.post('/api/entries', async ({ request }) => {
    const entry: FinanceEntry = {
      ...((await request.json()) as NewEntry),
      canEdit: true,
      canSettle: true,
      caseId: null,
      feeType: null,
      id: crypto.randomUUID(),
      kind: 'other_income',
      situation: 'open',
      updatedAt: new Date().toISOString(),
    }
    store.entries.unshift(entry)
    return HttpResponse.json(entry, { status: 201 })
  }),
  http.patch('/api/entries/:id', async ({ params, request }) => {
    const entry = store.entries.find(({ id }) => id === params.id)
    if (!entry) return HttpResponse.json(null, { status: 404 })
    Object.assign(entry, (await request.json()) as Partial<FinanceEntry>, {
      canSettle: false,
    })
    return HttpResponse.json(entry)
  }),
]
