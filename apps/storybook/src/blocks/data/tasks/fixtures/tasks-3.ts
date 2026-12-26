import type { UnassignedTask } from '@tc96/blocks/data/tasks/tasks-3'

const bruna = { id: 'bruna', label: 'Bruna Leal' }
const camila = { id: 'camila', label: 'Camila Duarte' }
const otavio = { id: 'otavio', label: 'Otávio Reis' }
const rafael = { id: 'rafael', label: 'Rafael Nunes' }

export const unassignedProjects = [
  { id: 'Aplicativo do cliente', label: 'Aplicativo do cliente' },
  { id: 'Nova cobrança', label: 'Nova cobrança' },
]

export const unassignedTasks: readonly UnassignedTask[] = [
  {
    candidates: [
      { load: 0.44, person: bruna, reason: 'Fez 4 tarefas parecidas' },
      { load: 1.44, person: rafael, reason: 'Escreveu esta parte' },
    ],
    dueOn: '2026-12-22',
    estimate: '6h',
    id: 'retry',
    overdue: true,
    priority: 'urgent',
    project: 'Nova cobrança',
    proposedTo: null,
    title: 'Repetir a cobrança que falhou',
  },
  {
    candidates: [
      { load: 0.56, person: otavio, reason: 'Cuida dos contratos' },
      { load: 0.94, person: camila, reason: 'Acompanha a loja' },
    ],
    dueOn: '2026-12-29',
    estimate: '3h',
    id: 'policy',
    priority: 'high',
    project: 'Aplicativo do cliente',
    proposedTo: 'otavio',
    title: 'Revisar a política de privacidade',
  },
  {
    candidates: [
      { load: 0.44, person: bruna, reason: 'Conhece o aplicativo' },
      { load: 0.94, person: camila, reason: 'Pediu a mudança' },
    ],
    dueOn: '2027-01-06',
    estimate: null,
    id: 'onboarding',
    priority: 'medium',
    project: 'Aplicativo do cliente',
    proposedTo: null,
    title: 'Encurtar o primeiro acesso',
  },
  {
    candidates: [],
    dueOn: null,
    estimate: '12h',
    id: 'audit',
    priority: 'low',
    project: 'Nova cobrança',
    proposedTo: null,
    title: 'Conferir os recibos de novembro',
  },
]
