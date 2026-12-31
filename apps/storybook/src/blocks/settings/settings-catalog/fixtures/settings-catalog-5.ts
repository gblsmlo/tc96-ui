import { statusAppearance } from '@tc96/primitives/lib/vocabulary'

export const statusGroups = [
  {
    id: 'group-ativos',
    statuses: [
      {
        ...statusAppearance.backlog,
        id: 'status-rascunho',
        label: 'Rascunho',
        projects: 3,
      },
      {
        ...statusAppearance['in-progress'],
        id: 'status-em-andamento',
        label: 'Em andamento',
        projects: 12,
      },
    ],
    title: 'Ativos',
  },
  {
    id: 'group-encerrados',
    statuses: [
      {
        ...statusAppearance.done,
        id: 'status-concluido',
        label: 'Concluído',
        projects: 1,
      },
      {
        ...statusAppearance.canceled,
        id: 'status-cancelado',
        label: 'Cancelado',
        projects: undefined,
      },
    ],
    title: 'Encerrados',
  },
]
