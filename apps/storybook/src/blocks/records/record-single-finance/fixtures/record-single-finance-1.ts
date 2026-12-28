import type { RecordSingleFinance1Props } from '@tc96/blocks/records/record-single-finance/record-single-finance-1'
import { bruno, marina } from '../../shared/record-single/record-single-data.ts'
import {
  caseItem,
  clientItems,
  contract,
  copyLink,
  financeNotes,
  propertyOptions,
  recordInfo,
} from './finance-record-data.ts'

export const entryActivities: NonNullable<
  RecordSingleFinance1Props['activities']
> = [
  {
    actor: bruno,
    at: '2026-11-18T13:05:00.000Z',
    body: 'Liguei para falar da parcela. Ela paga até sexta.',
    id: 'call',
    kind: 'comment',
  },
  {
    actor: marina,
    at: '2026-11-12T12:00:00.000Z',
    id: 'reversal',
    kind: 'action',
    object: 'o pagamento de R$ 850,00',
    verb: 'estornou',
  },
  {
    actor: bruno,
    at: '2026-11-10T17:00:00.000Z',
    id: 'settlement',
    kind: 'action',
    object: 'o pagamento de R$ 850,00',
    verb: 'registrou',
  },
  {
    actor: marina,
    at: '2026-11-03T12:00:00.000Z',
    id: 'charge',
    kind: 'action',
    object: 'a cobrança por Pix',
    verb: 'emitiu',
  },
  {
    actor: marina,
    at: '2026-08-03T12:00:00.000Z',
    id: 'created',
    kind: 'action',
    verb: 'criou o lançamento',
  },
]

const installmentAmount = 850
const installmentCount = 10
const paidCount = 3
const current = 4

const paid = { label: 'Pago', status: 'success' } as const
const overdue = { label: 'Vencido', status: 'error' } as const
const open = { label: 'Em aberto', status: 'plan' } as const

const badgeOf = (number: number, settled: boolean) => {
  if (number <= paidCount || (settled && number === current)) return paid
  return number === current ? overdue : open
}

const actionsOf = (number: number, settled: boolean) => {
  if (badgeOf(number, settled) === paid) return ['receipt', 'reverse']
  return number === current
    ? ['settle', 'contact', 'reissueCharge']
    : ['settle', 'issueCharge']
}

const dueDateOf = (number: number) => {
  const month = 7 + number
  const year = month > 12 ? 2027 : 2026
  return `10/${String(((month - 1) % 12) + 1).padStart(2, '0')}/${year}`
}

export const installmentsOf = (settled: boolean) =>
  Array.from({ length: installmentCount }, (_, index) => {
    const number = index + 1
    return {
      actions: actionsOf(number, settled),
      badge: badgeOf(number, settled),
      href:
        number === current ? undefined : `/financeiro/lancamentos/${number}`,
      id: `installment-${number}`,
      text: dueDateOf(number),
      title: `Parcela ${number}`,
    }
  })

export const movementsOf = (settled: boolean) => [
  ...(settled
    ? [
        {
          icon: 'moneyIn',
          id: 'second-settlement',
          text: 'R$ 850,00 · 18/11',
          title: 'Quitação em Itaú PJ',
        },
      ]
    : []),
  {
    icon: 'refund',
    id: 'reversal',
    text: 'R$ 850,00 · 12/11',
    title: 'Estorno: Pix devolvido',
  },
  {
    icon: 'moneyIn',
    id: 'settlement',
    text: 'R$ 850,00 · 10/11',
    title: 'Quitação em Itaú PJ',
  },
]

export const contractStatuses = (settled: boolean) => {
  const received = settled ? current : paidCount
  const upcoming = installmentCount - current
  return [
    {
      count: received,
      id: 'received',
      label: 'Recebido',
      tone: 'success' as const,
      value: received * installmentAmount,
    },
    ...(settled
      ? []
      : [
          {
            count: 1,
            id: 'overdue',
            label: 'Vencido',
            tone: 'destructive' as const,
            value: installmentAmount,
          },
        ]),
    {
      count: upcoming,
      id: 'upcoming',
      label: 'A vencer',
      tone: 'info' as const,
      value: upcoming * installmentAmount,
    },
  ]
}

export const entry = {
  attention: [
    {
      actions: [
        { icon: 'answered', id: 'pay', label: 'Registrar pagamento' },
        { icon: 'email', id: 'charge', label: 'Enviar cobrança' },
        { icon: 'due', id: 'renegotiate', label: 'Renegociar' },
      ],
      icon: 'overdue',
      id: 'overdue',
      meta: 'Helena prometeu pagar até 20/11',
      title: 'Cobrar a parcela vencida há 8 dias',
      tone: 'danger',
    },
  ],
  notes: financeNotes([
    { text: 'Honorários contratuais da ação contra o Banco Exemplo, ' },
    { bold: true, text: 'em 10 parcelas mensais' },
    { text: '.' },
  ]),
  groups: {
    case: [caseItem],
    charge: {
      lastContact: '12/11/2026, por e-mail',
      status: { label: 'Ativa', status: 'run' },
    },
    client: clientItems,
    documents: [
      {
        actions: ['download', 'rename', 'pin', 'delete'],
        id: 'contract',
        text: '03/08/2026',
        title: 'Contrato de honorários.pdf',
      },
    ],
    installments: installmentsOf(false),
    movements: movementsOf(false),
    record: recordInfo,
  },
  moreActions: [
    copyLink,
    { destructive: true, id: 'cancel', label: 'Cancelar lançamento' },
  ],
  properties: {
    account: 'Itaú PJ',
    amount: 85000,
    category: 'Honorários',
    costCenter: 'Consumidor',
    counterpartAccount: null,
    discount: null,
    discountReason: null,
    dueOn: '2026-11-10',
    feeType: 'contractual',
    kind: 'fee',
    owner: 'marina',
    paidAmount: null,
    paidDifference: null,
    status: 'overdue',
  },
  propertyOptions,
  subtitle: contract,
  title: 'Parcela 4 dos honorários de Helena Siqueira',
} satisfies RecordSingleFinance1Props
