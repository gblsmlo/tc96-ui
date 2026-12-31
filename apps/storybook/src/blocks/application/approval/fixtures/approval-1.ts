export const approvalSteps = [
  {
    current: false,
    date: '12 nov 2026, 09:30',
    id: 'request',
    name: 'Solicitação',
    owner: 'Ana Costa',
    status: 'approved',
  },
  {
    current: false,
    date: '13 nov 2026, 14:10',
    id: 'manager',
    name: 'Gestor da área',
    owner: 'Carlos Lima',
    status: 'approved',
  },
  {
    current: true,
    date: 'Aguardando desde 16 nov 2026',
    id: 'finance',
    name: 'Financeiro',
    owner: 'Marina Souza',
    status: 'pending',
  },
  {
    current: false,
    date: 'Prazo em 20 nov 2026',
    id: 'board',
    name: 'Diretoria',
    owner: 'Paulo Reis',
    status: 'pending',
  },
] as const

export const approvalTones = {
  approved: 'success',
  pending: 'warning',
  rejected: 'error',
} as const
