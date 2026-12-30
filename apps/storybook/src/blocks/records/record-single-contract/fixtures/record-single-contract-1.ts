import type { RecordSingleContract1Props } from '@tc96/blocks/records/record-single'
import {
  caseItem,
  copyLink,
  financeNotes,
  recordInfo,
} from '../../record-single-finance/fixtures/finance-record-data.ts'
import { installmentsOf } from '../../record-single-finance/fixtures/record-single-finance-1.ts'
import {
  bruno,
  marina,
  options,
  owners,
  recordGroupOptions,
} from '../../shared/record-single/record-single-data.ts'

export const contractActivitySeenAt = '2026-11-18T10:00:00.000Z'

export const contractActivities: NonNullable<
  RecordSingleContract1Props['activities']
> = [
  {
    actor: bruno,
    at: '2026-11-18T13:05:00.000Z',
    body: 'Helena perguntou se o reajuste muda as parcelas que já venceram. Respondi que não.',
    id: 'question',
    kind: 'comment',
  },
  {
    actor: marina,
    at: '2026-08-03T12:20:00.000Z',
    id: 'installments',
    kind: 'action',
    object: 'os honorários em 10 parcelas',
    verb: 'lançou',
  },
  {
    actor: marina,
    at: '2026-08-03T12:10:00.000Z',
    id: 'signed',
    kind: 'action',
    object: '03/08/2026',
    preposition: 'para',
    subject: 'Assinado em',
    verb: 'alterou',
  },
  {
    actor: marina,
    at: '2026-08-03T12:00:00.000Z',
    id: 'created',
    kind: 'action',
    verb: 'criou o contrato',
  },
]

/** The totals of the contract, which the case it belongs to also shows. */
export const fees = {
  open: { value: 'R$ 5.950,00' },
  overdue: { value: 'R$ 850,00' },
  received: { progress: 0.3, value: 'R$ 2.550,00' },
  successFee: { value: 'R$ 8.520,00' },
}

export const lead = {
  href: '/crm/leads/helena-siqueira',
  icon: 'lead',
  id: 'helena-siqueira',
  section: 'leads',
  title: 'Cobrança de seguro no cartão',
}

export const contract = {
  attention: [
    {
      actions: [
        { icon: 'amount', id: 'adjust', label: 'Reajustar parcelas' },
        { icon: 'email', id: 'notify', label: 'Avisar a cliente' },
      ],
      icon: 'due',
      id: 'adjustment',
      meta: 'Até 30/11',
      title: 'Aplicar o reajuste anual do valor',
      tone: 'warning',
    },
  ],
  groupOptions: recordGroupOptions,
  groups: {
    associations: [lead, { ...caseItem, icon: 'case', section: 'cases' }],
    costs: [
      {
        actionValues: { status: 'settled' },
        actions: ['open', 'status', 'receipt'],
        icon: 'moneyOut',
        id: 'court-fees',
        section: 'expenses',
        text: 'R$ 426,00',
        title: 'Custas iniciais',
      },
      {
        actionValues: { status: 'settled' },
        actions: ['open', 'status', 'receipt'],
        icon: 'moneyOut',
        id: 'copies',
        section: 'expenses',
        text: 'R$ 105,00',
        title: 'Cópias autenticadas',
      },
      {
        actionValues: { status: 'open' },
        actions: ['open', 'status', 'contact'],
        icon: 'refund',
        id: 'copies-reimbursement',
        section: 'reimbursements',
        text: 'R$ 105,00',
        title: 'Cópias autenticadas',
      },
    ],
    fees,
    installments: installmentsOf(false),
    record: recordInfo,
  },
  notes: financeNotes([
    { text: 'O valor cobre a ação até a sentença. ' },
    { bold: true, text: 'Recurso é cobrado à parte' },
    { text: ', com novo contrato.' },
  ]),
  moreActions: [
    { icon: 'transfer', id: 'renegotiate', label: 'Renegociar parcelas' },
    copyLink,
    {
      destructive: true,
      icon: 'cancel',
      id: 'close',
      label: 'Encerrar contrato',
    },
  ],
  properties: {
    amount: 850000,
    area: 'Consumidor',
    billingModel: 'fixed',
    client: 'Helena Siqueira',
    owner: 'marina',
    signedOn: '2026-08-03',
    status: 'active',
    successFee: '30%',
  },
  propertyOptions: {
    area: options(['Consumidor', 'Bancário', 'Trabalhista']),
    owner: owners,
  },
  title: 'Honorários de Helena Siqueira contra o Banco Exemplo',
} satisfies RecordSingleContract1Props
