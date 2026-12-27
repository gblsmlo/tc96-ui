import type { RecordSingleCrm1Props } from '@tc96/blocks/records/record-single-crm/record-single-crm-1'
import {
  bruno,
  marina,
  options,
  owners,
} from '../../shared/record-single/record-single-data.ts'

export const crmActivitySeenAt = '2026-11-18T10:00:00.000Z'

export const crmActivities: NonNullable<RecordSingleCrm1Props['activities']> = [
  {
    actor: bruno,
    at: '2026-11-18T13:10:00.000Z',
    body: 'Liguei agora. O extrato sai do banco amanhã.',
    id: 'call',
    kind: 'comment',
  },
  {
    at: '2026-11-18T12:30:00.000Z',
    body: 'Bom dia! Segue o comprovante do Pix. O extrato eu peço ao banco hoje.',
    connector: 'email',
    id: 'proof',
    kind: 'connector',
    object: 'Comprovante do Pix, de Joaquim Nogueira',
    state: 'unanswered',
    verb: 'recebeu',
  },
  {
    actor: bruno,
    at: '2026-11-17T18:20:00.000Z',
    body: 'O cliente mandou o boletim de ocorrência. Falta o extrato do banco.',
    id: 'report',
    kind: 'comment',
  },
  {
    actor: bruno,
    at: '2026-11-17T18:05:00.000Z',
    id: 'report-file',
    kind: 'action',
    object: 'Boletim de ocorrência.pdf',
    verb: 'anexou',
  },
  {
    actor: marina,
    at: '2026-11-17T13:15:00.000Z',
    id: 'amount',
    kind: 'action',
    object: 'R$ 6.000,00',
    preposition: 'para',
    subject: 'Valor',
    verb: 'alterou',
  },
  {
    actor: marina,
    at: '2026-11-17T13:00:00.000Z',
    body: 'O valor inclui o segundo Pix?',
    id: 'question',
    kind: 'comment',
  },
  {
    at: '2026-11-16T15:00:00.000Z',
    body: 'Olá, Joaquim. Para seguir, precisamos do boletim de ocorrência, do comprovante do Pix e do extrato do banco.',
    connector: 'email',
    id: 'documents',
    kind: 'connector',
    object: 'Pedido de documentos, para Joaquim Nogueira',
    state: 'answered',
    verb: 'enviou',
  },
  {
    actor: bruno,
    at: '2026-11-16T14:40:00.000Z',
    id: 'stage',
    kind: 'action',
    object: 'Qualificação',
    preposition: 'para',
    subject: 'Etapa',
    verb: 'alterou',
  },
  {
    actor: bruno,
    at: '2026-11-16T12:27:00.000Z',
    id: 'contact',
    kind: 'action',
    subject: 'Primeiro contato',
    verb: 'marcou',
  },
  {
    actor: marina,
    at: '2026-11-16T12:10:00.000Z',
    id: 'owner',
    kind: 'action',
    object: 'Bruno Lima',
    preposition: 'para',
    subject: 'Responsável',
    verb: 'alterou',
  },
  {
    actor: marina,
    at: '2026-11-16T12:05:00.000Z',
    id: 'created',
    kind: 'action',
    verb: 'criou o registro',
  },
]

export const crmRecord = {
  attention: [
    {
      actions: [
        { icon: 'status', id: 'open', label: 'Ver tarefa' },
        { icon: 'answered', id: 'complete', label: 'Concluir tarefa' },
        { icon: 'phone', id: 'call', label: 'Ligar para o contato' },
      ],
      icon: 'answered',
      id: 'agenda',
      meta: 'Bruno Lima · hoje',
      title: 'Cobrar o extrato do banco',
      tone: 'warning',
    },
  ],
  groupOptions: {
    origin: { campaign: options(['Golpe do Pix']) },
  },
  groups: {
    contact: [
      { id: 'joaquim', text: '(11) 5555-0142', title: 'Joaquim Nogueira' },
    ],
    documents: [
      {
        id: 'report',
        text: '17/11/2026',
        title: 'Boletim de ocorrência.pdf',
      },
      { id: 'pix', text: '16/11/2026', title: 'Comprovante do Pix.pdf' },
    ],
    firstContact: {
      answeredAt: '2026-11-16T12:27:00.000Z',
      arrivedAt: '2026-11-16T12:05:00.000Z',
      wait: '22 min',
    },
    origin: { campaign: 'Golpe do Pix', referredBy: null },
    related: [],
    record: {
      createdAt: '2026-11-16T12:05:00.000Z',
      updatedAt: '2026-11-18T13:10:00.000Z',
    },
  },
  properties: {
    amount: 600000,
    owner: 'bruno',
    phone: '+551155550142',
    source: 'Redes sociais',
    stage: 'Qualificação',
    tags: ['Pix'],
  },
  propertyOptions: {
    owner: owners,
    source: options(['Redes sociais', 'Indicação']),
    stage: options(['Novo', 'Qualificação', 'Proposta', 'Ganho']),
    tags: options(['Pix', 'Banco']),
  },
  title: 'Golpe do Pix: contestação e ressarcimento',
} satisfies RecordSingleCrm1Props
