import type { RecordSingleFinance1Props } from '@tc96/blocks/records/record-single'
import { formatAmount } from '@tc96/core/helpers/format'
import {
  bruno,
  marina,
  recordGroupOptions,
} from '../../shared/record-single/record-single-data.ts'
import {
  amountFormat,
  caseItem,
  clientItems,
  contractLink,
  contractNumber,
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
    object: 'o Pix de R$ 850,00, devolvido pelo banco',
    verb: 'estornou',
  },
  {
    actor: bruno,
    at: '2026-11-10T17:00:00.000Z',
    id: 'settlement',
    kind: 'action',
    object: 'o pagamento de R$ 850,00 em Itaú PJ',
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

const lateCharges = [
  { detail: '2%', id: 'fine', label: 'Multa', value: 17 },
  { detail: '1% ao mês', id: 'interest', label: 'Juros', value: 2.27 },
  { detail: 'IPCA', id: 'correction', label: 'Correção', value: 1.13 },
]

const lateTotal = lateCharges.reduce((sum, { value }) => sum + value, 0)

export const amountDue = (updated: boolean) =>
  installmentAmount + (updated ? lateTotal : 0)

export const paidValues = (updated: boolean) =>
  updated
    ? {
        paidAmount: Math.round(amountDue(true) * 100),
        paidDifference: Math.round(lateTotal * 100),
      }
    : {}

export const settlementActivity = (updated: boolean) => ({
  actor: marina,
  at: '2026-11-18T14:00:00.000Z',
  id: 'second-settlement',
  kind: 'action' as const,
  object: `o pagamento de ${formatAmount(amountDue(updated), amountFormat)} em Itaú PJ`,
  verb: 'registrou',
})

const feesOf = (count: number) => ({
  count,
  value: count * installmentAmount,
})

export const feesSummary = (settled: boolean, updated: boolean) => {
  const received = settled ? current : paidCount
  const late = updated && !settled

  return {
    headline: {
      label: settled ? 'a receber em 10/12' : 'vencidos há 8 dias',
      value: amountDue(late),
    },
    lateCharges: late
      ? [
          {
            id: 'installment',
            label: `Parcela ${current}`,
            value: installmentAmount,
          },
          ...lateCharges,
        ]
      : [],
    received: feesOf(received),
    remaining: feesOf(installmentCount - received),
  }
}

export const entry = {
  contract: { href: contractLink.href, title: contractNumber },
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
    {
      actions: [{ icon: 'moneyOut', id: 'payout', label: 'Registrar repasse' }],
      icon: 'moneyOut',
      id: 'payout',
      meta: 'Até 24/11',
      title: 'Repassar R$ 9.100,00 do alvará à cliente',
      tone: 'warning',
    },
  ],
  notes: financeNotes([
    { text: 'Honorários contratuais da ação contra o Banco Exemplo, ' },
    { bold: true, text: 'em 10 parcelas mensais' },
    { text: '.' },
  ]),
  groupOptions: recordGroupOptions,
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
    expected: [
      { id: 'success', text: 'Após a sentença', title: 'Êxito de 30%' },
      { id: 'defeated', text: 'Se o banco perder', title: 'Sucumbência' },
    ],
    installments: installmentsOf(false),
    record: recordInfo,
  },
  moreActions: [
    copyLink,
    {
      destructive: true,
      icon: 'cancel',
      id: 'cancel',
      label: 'Cancelar lançamento',
    },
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
  title: 'Parcela 4 dos honorários de Helena Siqueira',
} satisfies RecordSingleFinance1Props
