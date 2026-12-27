import type { RecordActivity1Event } from '@tc96/blocks/records/record-activity/record-activity-1'

import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const events: RecordActivity1Event[] = [
  {
    action: 'aprovou a proposta comercial',
    actor: 'Marina Costa',
    avatarSrc: avatarUrl('Marina Costa'),
    attachments: [
      { id: 'proposal', label: 'proposta-atlas.pdf' },
      { id: 'contract', label: 'contrato.docx' },
    ],
    id: 'approved',
    status: { label: 'Aprovada', tone: 'success' },
    time: 'Hoje, 14:32',
  },
  {
    action: 'comentou na negociação',
    actor: 'Rafael Lima',
    avatarSrc: avatarUrl('Rafael Lima'),
    id: 'comment',
    time: 'Hoje, 11:05',
  },
  {
    action: 'alterou o prazo de entrega',
    actor: 'Júlia Andrade',
    avatarSrc: avatarUrl('Júlia Andrade'),
    id: 'deadline',
    status: { label: 'Em revisão', tone: 'warning' },
    time: 'Ontem, 17:48',
  },
  {
    action: 'criou a oportunidade',
    actor: 'Bruno Tavares',
    avatarSrc: avatarUrl('Bruno Tavares'),
    id: 'created',
    time: '18 de nov., 09:10',
  },
]
