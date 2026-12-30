import type { RecordSingleCrm3Props } from '@tc96/blocks/records/record-single'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'
import {
  bruno,
  marina,
  recordGroupOptions,
} from '../../shared/record-single/record-single-data.ts'
import { personNotes } from './crm-notes.ts'
import type { CrmPage } from './crm-page-api.ts'
import {
  moreActions,
  nextMeeting,
  nextTask,
  openOpportunities,
  recordInfo,
} from './crm-record-data.ts'

export const crm3Activities: NonNullable<RecordSingleCrm3Props['activities']> =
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
      at: '2026-11-16T14:00:00.000Z',
      id: 'phone',
      kind: 'action',
      subject: 'Telefone',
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

export const crm3Record = {
  attention: [nextTask, nextMeeting],
  notes: personNotes,
  groupOptions: recordGroupOptions,
  groups: {
    documents: [
      { id: 'proposal', text: '13/11/2026', title: 'Proposta comercial.pdf' },
      { id: 'minutes', text: '02/11/2026', title: 'Ata da reunião.pdf' },
    ],
    opportunities: openOpportunities,
    record: recordInfo,
  },
  imageUrl: avatarUrl('Marta Vilela'),
  moreActions,
  properties: {
    company: 'exemplo-alimentos',
    email: 'marta@exemplo.com.br',
    jobTitle: 'Diretora de operações',
    linkedin: 'linkedin.com/in/marta-exemplo',
    phone: '+551155550188',
  },
  propertyOptions: {
    company: [
      { label: 'Exemplo Alimentos', value: 'exemplo-alimentos' },
      { label: 'Exemplo Logística', value: 'exemplo-logistica' },
    ],
  },
  subtitle: 'Decide a compra · São Paulo, SP · contato desde out. 2026',
  summary: {
    email: 'marta@exemplo.com.br',
    periods: [
      { calls: 0, label: '12/10', meetings: 0, messages: 2, tasks: 0 },
      { calls: 1, label: '19/10', meetings: 1, messages: 1, tasks: 1 },
      { calls: 0, label: '26/10', meetings: 0, messages: 3, tasks: 0 },
      { calls: 1, label: '02/11', meetings: 1, messages: 3, tasks: 1 },
      { calls: 1, label: '09/11', meetings: 0, messages: 2, tasks: 0 },
      { calls: 1, label: '16/11', meetings: 0, messages: 4, tasks: 1 },
    ],
    phone: '+551155550188',
    stats: [
      { id: 'opportunities', label: 'Em aberto', value: '2' },
      { id: 'lastContact', label: 'Último contato', value: 'Hoje' },
    ],
    whatsapp: '+551155550188',
  },
  title: 'Marta Vilela',
  websites: { 'exemplo-alimentos': 'https://exemplo.com.br' },
} satisfies CrmPage
