import {
  BellRingingIcon,
  DeviceMobileIcon,
  EnvelopeSimpleIcon,
} from '@phosphor-icons/react'

export const channels = [
  { icon: EnvelopeSimpleIcon, id: 'email', name: 'E-mail' },
  { icon: BellRingingIcon, id: 'push', name: 'Push' },
  { icon: DeviceMobileIcon, id: 'app', name: 'No app' },
]

export const eventCategories = [
  {
    events: [
      {
        description: 'Quando um lead é atribuído a você.',
        id: 'lead-assigned',
        name: 'Novo lead atribuído',
      },
      { id: 'lead-stage', name: 'Lead mudou de etapa' },
    ],
    id: 'leads',
    name: 'Leads',
  },
  {
    events: [
      { id: 'task-due', name: 'Tarefa vence hoje' },
      { id: 'task-mention', name: 'Você foi mencionado' },
    ],
    id: 'tasks',
    name: 'Tarefas',
  },
  {
    events: [
      { id: 'invoice-paid', name: 'Fatura paga' },
      { id: 'invoice-overdue', name: 'Fatura em atraso' },
    ],
    id: 'finance',
    name: 'Financeiro',
  },
]

export const channelsByEvent: Record<string, string[]> = {
  'invoice-overdue': ['email', 'push', 'app'],
  'invoice-paid': ['app'],
  'lead-assigned': ['email', 'push', 'app'],
  'lead-stage': ['app'],
  'task-due': ['email', 'app'],
  'task-mention': ['push', 'app'],
}
