import type { RecordSingleFinance2Props } from '@tc96/blocks/records/record-single'
import {
  marina,
  recordGroupOptions,
} from '../../shared/record-single/record-single-data.ts'
import {
  clientItems,
  contractLink,
  copyLink,
  financeNotes,
  propertyOptions,
  recordInfo,
} from './finance-record-data.ts'

export const paymentActivities: NonNullable<
  RecordSingleFinance2Props['activities']
> = [
  {
    actor: marina,
    at: '2026-10-13T12:20:00.000Z',
    body: 'Enviei o recibo para a Helena.',
    id: 'receipt',
    kind: 'comment',
  },
  {
    at: '2026-10-10T14:36:00.000Z',
    connector: 'provider',
    id: 'confirmed',
    kind: 'connector',
    object: 'a segunda tentativa, no cartão final 4821',
    state: 'confirmed',
    verb: 'aprovou',
  },
  {
    at: '2026-10-10T14:31:00.000Z',
    body: 'Limite insuficiente.',
    connector: 'provider',
    id: 'failed',
    kind: 'connector',
    object: 'a primeira tentativa, no cartão final 1234',
    state: 'failed',
    verb: 'recusou',
  },
  {
    actor: marina,
    at: '2026-10-05T12:00:00.000Z',
    id: 'link',
    kind: 'action',
    object: 'o link de pagamento',
    verb: 'enviou',
  },
]

export const paymentSplit = { fee: 27.2, net: 822.8 }

export const paymentReferences = [
  {
    href: '/financeiro/lancamentos/3',
    icon: 'charge',
    id: 'installment-3',
    title: 'Parcela 3 de 10',
  },
  { ...contractLink, icon: 'contract' },
] as const

export const refund = {
  amount: 85000,
  reason: 'Pedido da cliente',
  refundedOn: '2026-11-18',
}

export const payment = {
  attention: [
    {
      actions: [
        { icon: 'answered', id: 'reconcile', label: 'Conciliar' },
        { icon: 'account', id: 'statement', label: 'Ver extrato' },
      ],
      icon: 'account',
      id: 'reconcile',
      meta: 'Extrato de novembro',
      title: 'Conciliar com o extrato',
      tone: 'warning',
    },
  ],
  groupOptions: recordGroupOptions,
  groups: {
    client: clientItems,
    documents: [
      { id: 'receipt', text: '13/10/2026', title: 'Recibo de outubro.pdf' },
    ],
    record: { ...recordInfo, createdAt: '2026-10-10T14:36:00.000Z' },
    transaction: {
      authorization: '073194',
      availableOn: '2026-11-09',
      card: '•••• 4821',
      id: 'txn_9f27c1',
    },
  },
  notes: financeNotes([
    { text: 'Pago no cartão, em uma vez. A cliente pediu o recibo ' },
    { bold: true, text: 'em nome da empresa' },
    { text: '.' },
  ]),
  moreActions: [
    copyLink,
    {
      destructive: true,
      icon: 'refund',
      id: 'refund',
      label: 'Estornar pagamento',
    },
  ],
  properties: {
    account: 'Itaú PJ',
    amount: 85000,
    method: 'card',
    paidAt: '2026-10-10',
    status: 'settled',
  },
  propertyOptions: { account: propertyOptions.account },
  subtitle: 'Helena Siqueira',
  title: 'Honorários de outubro',
} satisfies RecordSingleFinance2Props
