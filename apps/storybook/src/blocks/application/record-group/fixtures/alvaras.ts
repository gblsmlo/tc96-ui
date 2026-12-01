import type {
  RecordGroupFinance5Alvara,
  RecordGroupFinance5Labels,
} from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-5'
import type {
  RecordGroupFilterField,
  RecordGroupFilterOption,
} from '@tc96/ui/patterns/records/group/core'
import { shellLabels } from './shell.tsx'

export const alvaraLabels: Partial<RecordGroupFinance5Labels> = {
  ...shellLabels,
  add: 'Registrar alvará',
  empty: 'Nenhum alvará registrado',
  lineKinds: {
    client_payment: 'Em custódia',
    reimbursement: 'Reembolso de despesa',
    success_fee: 'Honorário de êxito',
    sucumbencia: 'Sucumbência',
  },
  loading: 'Carregando alvarás',
  reason: 'Motivo',
  reversed: 'Estornado',
  rowActions: (name) => `Ações de ${name}`,
  title: 'Alvarás',
  unnumbered: 'Alvará',
}

const reverse = { destructive: true, id: 'reverse', label: 'Estornar alvará' }

export const alvaras: readonly RecordGroupFinance5Alvara[] = [
  {
    actions: [reverse],
    amount: 'R$ 100.000,00',
    id: 'alvara-1',
    lines: [
      {
        amount: 'R$ 30.000,00',
        dateLabel: '30 nov',
        id: 'alvara-1-fee',
        kind: 'success_fee',
      },
      {
        amount: 'R$ 1.280,00',
        dateLabel: '30 nov',
        id: 'alvara-1-reimbursement',
        kind: 'reimbursement',
      },
      {
        amount: 'R$ 10.000,00',
        dateLabel: '30 nov',
        id: 'alvara-1-sucumbencia',
        kind: 'sucumbencia',
      },
      {
        amount: 'R$ 58.720,00',
        dateLabel: '15 dez',
        id: 'alvara-1-client',
        kind: 'client_payment',
      },
    ],
    number: '2026/0481',
    receivedAt: '2026-11-30',
    receivedLabel: '30 nov',
    receivedTitle: '30/11/2026',
  },
  {
    amount: 'R$ 24.500,00',
    id: 'alvara-2',
    lines: [
      {
        amount: 'R$ 7.350,00',
        dateLabel: '03 nov',
        id: 'alvara-2-fee',
        kind: 'success_fee',
      },
      {
        amount: 'R$ 17.150,00',
        dateLabel: '17 nov',
        id: 'alvara-2-client',
        kind: 'client_payment',
      },
    ],
    number: '2026/0455',
    receivedAt: '2026-11-03',
    receivedLabel: '03 nov',
    receivedTitle: '03/11/2026',
    reversal: { reason: 'Valor levantado em duplicidade' },
  },
]

export const alvaraStatusOf = (alvara: RecordGroupFinance5Alvara) =>
  alvara.reversal ? 'reversed' : 'active'

export const alvaraFilters: readonly RecordGroupFilterField[] = [
  {
    allLabel: 'Todas as situações',
    id: 'status',
    label: 'Situação',
    options: [
      { label: 'Ativo', value: 'active' },
      { label: 'Estornado', value: 'reversed' },
    ],
  },
]

export const alvaraSortOptions: readonly RecordGroupFilterOption[] = [
  { label: 'Mais recentes', value: 'newest' },
  { label: 'Mais antigos', value: 'oldest' },
]

export const compareAlvaras = (
  a: RecordGroupFinance5Alvara,
  b: RecordGroupFinance5Alvara,
  sort: string,
) =>
  sort === 'oldest'
    ? a.receivedAt.localeCompare(b.receivedAt)
    : b.receivedAt.localeCompare(a.receivedAt)
