import type { RecordSingleLeads1Props } from '@tc96/blocks/records/record-single-leads/record-single-leads-1'
import {
  bruno,
  options,
  owners,
} from '../../shared/record-single/record-single-data.ts'

export const lead = {
  activities: [
    {
      actor: bruno,
      at: '2026-11-17T18:20:00.000Z',
      body: 'O cliente mandou o boletim de ocorrência. Falta o extrato do banco.',
      id: 'report',
      kind: 'comment',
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
  ],
  activitySeenAt: '2026-11-17T12:00:00.000Z',
  attention: [
    {
      actions: [
        { icon: 'status', id: 'open', label: 'Ver tarefa' },
        { icon: 'answered', id: 'complete', label: 'Concluir tarefa' },
        { icon: 'phone', id: 'call', label: 'Ligar para o lead' },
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
    agenda: [
      {
        badge: { label: 'Hoje', status: 'warning' },
        checked: false,
        id: 'statement',
        section: 'upcoming',
        title: 'Cobrar o extrato do banco',
      },
      {
        icon: 'schedule',
        id: 'meeting',
        section: 'upcoming',
        text: '19/11, 10:00',
        title: 'Consulta',
      },
      {
        checked: false,
        id: 'documents',
        section: 'upcoming',
        text: '19/11',
        title: 'Explicar os documentos da consulta',
      },
    ],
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
    outcome: [],
    record: {
      createdAt: '2026-11-16T12:05:00.000Z',
      updatedAt: '2026-11-17T18:20:00.000Z',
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
} satisfies RecordSingleLeads1Props
