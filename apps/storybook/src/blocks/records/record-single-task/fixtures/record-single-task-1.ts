import type { RecordSingleTask1Props } from '@tc96/blocks/records/record-single'
import {
  bruno,
  marina,
  owners,
} from '../../shared/record-single/record-single-data.ts'

export const subtasks = [
  { completed: true, id: 'message', title: 'Mandar mensagem à cliente' },
  { completed: true, id: 'september', title: 'Receber o extrato de setembro' },
  { completed: false, id: 'october', title: 'Receber o extrato de outubro' },
  { completed: false, id: 'november', title: 'Receber o extrato de novembro' },
  { completed: false, id: 'months', title: 'Conferir os meses recebidos' },
]

export const taskActivitySeenAt = '2026-11-18T10:00:00.000Z'

export const taskActivities: NonNullable<RecordSingleTask1Props['activities']> =
  [
    {
      actor: bruno,
      at: '2026-11-18T13:20:00.000Z',
      body: 'Setembro chegou completo. Falta outubro e o começo de novembro.',
      id: 'september-checked',
      kind: 'comment',
    },
    {
      at: '2026-11-18T12:55:00.000Z',
      body: 'Bom dia! Segue o extrato de setembro. O de outubro eu consigo baixar hoje à noite.',
      connector: 'email',
      id: 'september-received',
      kind: 'connector',
      object: 'Extrato de setembro, de Helena Siqueira',
      state: 'unanswered',
      verb: 'recebeu',
    },
    {
      actor: marina,
      at: '2026-11-18T12:40:00.000Z',
      body: 'Peça também a fatura de outubro.',
      id: 'invoice',
      kind: 'comment',
      replies: [
        {
          actor: bruno,
          at: '2026-11-18T12:48:00.000Z',
          body: 'Pedi junto com os extratos.',
          id: 'invoice-reply',
          kind: 'comment',
          verb: 'respondeu',
        },
      ],
    },
    {
      actor: bruno,
      at: '2026-11-17T20:10:00.000Z',
      id: 'message-done',
      kind: 'action',
      object: 'Mandar mensagem à cliente',
      verb: 'concluiu',
    },
    {
      at: '2026-11-17T20:05:00.000Z',
      body: 'Olá, Helena. Para mostrar que a cobrança continua, precisamos dos extratos de setembro a novembro. Pode responder a este e-mail com os arquivos.',
      connector: 'email',
      id: 'request-sent',
      kind: 'connector',
      object: 'Pedido de extratos, para Helena Siqueira',
      state: 'answered',
      verb: 'enviou',
    },
    {
      actor: marina,
      at: '2026-11-17T19:00:00.000Z',
      id: 'priority',
      kind: 'action',
      object: 'Alta',
      preposition: 'para',
      subject: 'Prioridade',
      verb: 'alterou',
    },
    {
      actor: marina,
      at: '2026-11-17T18:45:00.000Z',
      id: 'due-date',
      kind: 'action',
      object: '19 de nov.',
      preposition: 'para',
      subject: 'Prazo',
      verb: 'alterou',
    },
    {
      actor: marina,
      at: '2026-11-17T18:35:00.000Z',
      id: 'owner',
      kind: 'action',
      object: 'Bruno Lima',
      preposition: 'para',
      subject: 'Responsável',
      verb: 'alterou',
    },
    {
      actor: bruno,
      at: '2026-11-16T17:15:00.000Z',
      body: 'O banco diz que a cobrança parou em agosto. Precisamos provar o contrário.',
      id: 'reason',
      kind: 'comment',
    },
    {
      actor: marina,
      at: '2026-11-16T16:50:00.000Z',
      id: 'august-statements',
      kind: 'action',
      object: 'Extratos até agosto.pdf',
      verb: 'anexou',
    },
    {
      actor: marina,
      at: '2026-11-16T16:45:00.000Z',
      id: 'created',
      kind: 'action',
      verb: 'criou a tarefa',
    },
  ]

export const task = {
  description:
    'Precisamos dos extratos de setembro a novembro para mostrar que a cobrança continua.',
  groups: {
    documents: [
      {
        id: 'statements',
        text: '08/09/2026',
        title: 'Extratos até agosto.pdf',
      },
    ],
    record: {
      createdAt: '2026-11-16T16:45:00.000Z',
      updatedAt: '2026-11-18T13:20:00.000Z',
    },
  },
  properties: {
    dueDate: '2026-11-19',
    owner: 'bruno',
    priority: 'high',
    status: 'todo',
  },
  propertyOptions: { owner: owners },
  title: 'Pedir extrato atualizado à cliente',
} satisfies RecordSingleTask1Props
