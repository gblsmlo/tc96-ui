export const crmSeenAt = '2026-11-18T10:00:00.000Z'

export const companyItem = {
  href: '/empresas/exemplo-alimentos',
  id: 'exemplo-alimentos',
  title: 'Exemplo Alimentos',
}

export const mainContactItem = {
  href: '/pessoas/marta-vilela',
  id: 'marta-vilela',
  person: { name: 'Marta Vilela' },
  title: 'Marta Vilela',
}

export const openOpportunities = [
  {
    badge: { label: 'Proposta', status: 'run' },
    href: '/oportunidades/plano-anual',
    id: 'plano-anual',
    text: 'R$ 48.000',
    title: 'Plano anual de gestão',
  },
  {
    badge: { label: 'Triagem', status: 'plan' },
    href: '/oportunidades/treinamento',
    id: 'treinamento',
    text: 'R$ 18.000',
    title: 'Treinamento da equipe',
  },
] as const

export const nextTask = {
  actions: [
    { icon: 'status', id: 'open', label: 'Ver tarefa' },
    { icon: 'answered', id: 'complete', label: 'Concluir tarefa' },
  ],
  icon: 'answered',
  id: 'task',
  meta: 'Bruno Lima · hoje',
  title: 'Ligar para Marta sobre a proposta',
  tone: 'warning',
} as const

export const nextMeeting = {
  actions: [{ icon: 'meeting', id: 'open', label: 'Ver reunião' }],
  icon: 'meeting',
  id: 'meeting',
  meta: '20/11 · 10:00',
  title: 'Reunião com a diretoria',
} as const

export const recordInfo = {
  createdAt: '2026-10-05T12:00:00.000Z',
  createdBy: 'Marina Costa',
  updatedAt: '2026-11-18T13:10:00.000Z',
}

export const moreActions = [
  { icon: 'link', id: 'copy-link', label: 'Copiar link' },
  { destructive: true, id: 'archive', label: 'Arquivar' },
]
