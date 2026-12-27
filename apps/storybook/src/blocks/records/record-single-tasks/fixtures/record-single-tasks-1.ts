import type { RecordSingleTasks1Props } from '@tc96/blocks/records/record-single-tasks/record-single-tasks-1'
import {
  marina,
  owners,
} from '../../shared/record-single/record-single-data.ts'

export const subtasks = [
  { completed: true, id: 'message', title: 'Mandar mensagem à cliente' },
  { completed: false, id: 'months', title: 'Conferir os meses recebidos' },
]

export const task = {
  activities: [
    {
      actor: marina,
      at: '2026-11-18T12:40:00.000Z',
      body: 'Peça também a fatura de outubro.',
      id: 'invoice',
      kind: 'comment',
    },
    {
      actor: marina,
      at: '2026-11-17T18:30:00.000Z',
      id: 'created',
      kind: 'action',
      verb: 'criou a tarefa',
    },
  ],
  activitySeenAt: '2026-11-18T12:45:00.000Z',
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
      createdAt: '2026-11-17T18:30:00.000Z',
      updatedAt: '2026-11-18T12:40:00.000Z',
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
} satisfies RecordSingleTasks1Props
