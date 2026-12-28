import type { RecordSingleCrm4Props } from '@tc96/blocks/records/record-single-crm/record-single-crm-4'
import { opportunityNotes } from './crm-notes.ts'
import type { CrmPage } from './crm-page-api.ts'
import {
  bruno,
  marina,
  options,
  owners,
} from '../../shared/record-single/record-single-data.ts'
import {
  companyItem,
  mainContactItem,
  moreActions,
  nextTask,
  recordInfo,
} from './crm-record-data.ts'

export const crm4Activities: NonNullable<RecordSingleCrm4Props['activities']> =
  [
    {
      at: '2026-11-18T12:30:00.000Z',
      body: 'Bom dia! A diretoria pediu a proposta com o prazo de implantação.',
      connector: 'email',
      id: 'reply',
      kind: 'connector',
      object: 'Proposta do plano anual, de Marta Vilela',
      state: 'unanswered',
      verb: 'recebeu',
    },
    {
      actor: bruno,
      at: '2026-11-17T18:20:00.000Z',
      body: 'Marta decide junto com o financeiro. O prazo pesa mais que o preço.',
      id: 'note',
      kind: 'comment',
    },
    {
      actor: bruno,
      at: '2026-11-13T15:10:00.000Z',
      id: 'stage',
      kind: 'action',
      object: 'Proposta',
      preposition: 'para',
      subject: 'Etapa',
      verb: 'alterou',
    },
    {
      at: '2026-11-13T15:00:00.000Z',
      body: 'Olá, Marta. Segue a proposta do plano anual.',
      connector: 'email',
      id: 'proposal',
      kind: 'connector',
      object: 'Proposta do plano anual, para Marta Vilela',
      state: 'answered',
      verb: 'enviou',
    },
    {
      actor: marina,
      at: '2026-10-05T12:00:00.000Z',
      id: 'created',
      kind: 'action',
      verb: 'criou o registro',
    },
  ]

export const crm4Stages = [
  { id: 'new', label: 'Novo' },
  { id: 'screening', label: 'Triagem' },
  { id: 'meeting', label: 'Reunião' },
  { id: 'proposal', label: 'Proposta' },
  { id: 'negotiation', label: 'Negociação' },
]

export const crm4Record = {
  attention: [nextTask],
  notes: opportunityNotes,
  groups: {
    company: [{ ...companyItem, text: 'São Paulo, SP' }],
    contact: [
      { ...mainContactItem, text: 'Diretora de operações' },
      {
        href: 'mailto:marta@exemplo.com.br',
        icon: 'email',
        id: 'email',
        title: 'marta@exemplo.com.br',
      },
      {
        href: 'tel:+551155550188',
        icon: 'phone',
        id: 'phone',
        title: '+55 11 5555 0188',
      },
    ],
    documents: [
      { id: 'proposal', text: '13/11/2026', title: 'Proposta comercial.pdf' },
    ],
    record: recordInfo,
  },
  moreActions: [
    { icon: 'overdue', id: 'lose', label: 'Marcar como perdida' },
    ...moreActions,
  ],
  properties: {
    amount: 4800000,
    closeDate: '2026-11-30',
    lossReason: null,
    owner: 'bruno',
    stage: 'proposal',
  },
  propertyOptions: {
    lossReason: options(['Preço', 'Prazo', 'Concorrente', 'Sem resposta']),
    owner: owners,
    stage: crm4Stages.map(({ id, label }) => ({ label, value: id })),
  },
  subtitle: 'Exemplo Alimentos',
  title: 'Plano anual de gestão',
  daysInStage: 5,
} satisfies CrmPage
