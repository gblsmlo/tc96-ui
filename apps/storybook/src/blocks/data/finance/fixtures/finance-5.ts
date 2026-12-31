import { finance5Texts } from '@tc96/locales/pt-BR/blocks/data/finance'
import { collectionType, defineCollection } from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'

interface ClientBalance {
  balanceCents: number
  id: string
  title: string
}

export const clientMoneyCollection = defineCollection({
  key: 'finance-client-money',
  record: { type: collectionType<ClientBalance>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  views: { all: true, saved: true },
  columns: [
    { id: 'title', sort: 'title', size: 320, loading: 'title' },
    {
      id: 'balance',
      sort: 'balance',
      size: 180,
      hideable: true,
      icon: 'balance',
    },
  ],
  sorts: ['title', 'balance'],
  events: { export: collectionType<null>() },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20 },
  labels: finance5Texts.labels,
  texts: finance5Texts.texts,
})

export const clientMoneyRules = {
  definition: clientMoneyCollection,
  fields: { balance: 'balanceCents' },
} satisfies CollectionRules<ClientBalance>

export const clientBalances: readonly ClientBalance[] = [
  { balanceCents: 300_000, id: 'helena', title: 'Helena Prado' },
  { balanceCents: 1_250_000, id: 'moinho', title: 'Moinho Santa Clara Ltda.' },
  { balanceCents: 87_000, id: 'transvale', title: 'TransVale Logística S.A.' },
  { balanceCents: 420_000, id: 'clinica', title: 'Clínica Vida Plena' },
  { balanceCents: 15_000, id: 'otavio', title: 'Otávio Meireles' },
  { balanceCents: 960_000, id: 'horizonte', title: 'Construtora Horizonte' },
  { balanceCents: 54_000, id: 'marcos', title: 'Marcos Vinícius Lopes' },
  { balanceCents: 230_000, id: 'serra-verde', title: 'Agro Serra Verde' },
  { balanceCents: 118_000, id: 'pequeno-saber', title: 'Escola Pequeno Saber' },
  { balanceCents: 1_890_000, id: 'ana-clara', title: 'Ana Clara Bittencourt' },
]
