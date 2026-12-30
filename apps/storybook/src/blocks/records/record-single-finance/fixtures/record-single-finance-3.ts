import type { RecordSingleFinance3Props } from '@tc96/blocks/records/record-single'
import {
  bruno,
  marina,
  options,
  recordGroupOptions,
} from '../../shared/record-single/record-single-data.ts'
import {
  caseItem,
  copyLink,
  financeNotes,
  propertyOptions,
  recordInfo,
} from './finance-record-data.ts'

export const clientMoneyActivities: NonNullable<
  RecordSingleFinance3Props['activities']
> = [
  {
    at: '2026-11-17T15:10:00.000Z',
    body: 'Pode mandar para a minha chave Pix, por favor.',
    connector: 'email',
    id: 'key',
    kind: 'connector',
    object: 'Dados para o repasse, de Helena Siqueira',
    state: 'answered',
    verb: 'recebeu',
  },
  {
    actor: bruno,
    at: '2026-11-16T18:00:00.000Z',
    body: 'Separei os honorários de êxito. O repasse é de R$ 9.100,00.',
    id: 'split',
    kind: 'comment',
  },
  {
    actor: marina,
    at: '2026-11-03T13:00:00.000Z',
    id: 'warrant',
    kind: 'action',
    object: 'o valor do alvará',
    verb: 'registrou',
  },
  {
    actor: marina,
    at: '2026-10-02T13:00:00.000Z',
    id: 'first-payout',
    kind: 'action',
    object: 'o repasse do acordo',
    verb: 'registrou',
  },
]

export const balanceHistory = [
  { label: 'ago.', value: 0 },
  { label: 'set.', value: 4300 },
  { label: 'out.', value: 1900 },
  { label: 'nov.', value: 13900 },
]

export const clientMoney = {
  attention: [
    {
      actions: [
        { icon: 'moneyOut', id: 'pay', label: 'Registrar repasse' },
        { icon: 'email', id: 'notify', label: 'Avisar a cliente' },
      ],
      icon: 'due',
      id: 'payout',
      meta: 'Até 24/11',
      title: 'Repassar R$ 9.100,00 do alvará',
      tone: 'warning',
    },
  ],
  groupOptions: recordGroupOptions,
  groups: {
    cases: [caseItem],
    documents: [
      {
        id: 'warrant',
        text: '03/11/2026',
        title: 'Alvará de levantamento.pdf',
      },
      {
        id: 'payout-receipt',
        text: '02/10/2026',
        title: 'Comprovante do repasse.pdf',
      },
    ],
    movements: [
      {
        href: '/financeiro/lancamentos/alvara',
        icon: 'moneyIn',
        id: 'warrant',
        text: 'R$ 12.000,00 · 03/11',
        title: 'Alvará de levantamento',
      },
      {
        href: '/financeiro/lancamentos/repasse',
        icon: 'moneyOut',
        id: 'first-payout',
        text: 'R$ 2.400,00 · 02/10',
        title: 'Repasse do acordo parcial',
      },
      {
        href: '/financeiro/lancamentos/acordo',
        icon: 'moneyIn',
        id: 'settlement',
        text: 'R$ 4.300,00 · 18/09',
        title: 'Acordo parcial com o banco',
      },
    ],
    record: recordInfo,
  },
  notes: financeNotes([
    {
      text: 'O alvará cobre o acordo e os honorários de êxito. O repasse sai ',
    },
    { bold: true, text: 'até 24/11, por Pix' },
    { text: '.' },
  ]),
  moreActions: [
    copyLink,
    { icon: 'contract', id: 'report', label: 'Gerar prestação de contas' },
  ],
  properties: {
    account: '0000 / 00000-0',
    bank: 'Banco do Brasil',
    beneficiary: 'Helena Siqueira',
    owner: 'bruno',
    pixKey: '+55 11 5555 0142',
    tags: ['Alvará'],
  },
  propertyOptions: {
    owner: propertyOptions.owner,
    tags: options(['Alvará', 'Acordo']),
  },
  subtitle: 'Valores de cliente em custódia',
  title: 'Helena Siqueira',
} satisfies RecordSingleFinance3Props
