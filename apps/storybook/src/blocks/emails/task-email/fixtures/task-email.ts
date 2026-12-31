export const reminder = {
  appName: 'Acme',
  days: 3,
  settingsUrl: 'https://acme.example/ajustes/notificacoes',
  tasksUrl: 'https://acme.example/tarefas',
}

export const upcomingTasks = [
  {
    due: { day: 29, month: 12, year: 2026 },
    id: 'contract',
    project: 'Projeto Aurora',
    title: 'Revisar contrato',
    url: 'https://acme.example/tarefas/revisar-contrato',
  },
  {
    due: { day: 30, month: 12, year: 2026 },
    id: 'photos',
    project: 'Site novo',
    title: 'Escolher fotos da página inicial',
    url: 'https://acme.example/tarefas/escolher-fotos',
  },
  {
    due: { day: 31, month: 12, year: 2026 },
    id: 'budget',
    project: 'Projeto Aurora',
    title: 'Enviar orçamento final',
    url: 'https://acme.example/tarefas/enviar-orcamento',
  },
]

export const overdueItems = [
  {
    daysLate: 5,
    id: 'reply',
    project: 'Projeto Aurora',
    title: 'Prazo de resposta ao cliente',
    url: 'https://acme.example/prazos/resposta-ao-cliente',
  },
  {
    daysLate: 1,
    id: 'texts',
    project: 'Site novo',
    title: 'Aprovar textos da campanha',
    url: 'https://acme.example/tarefas/aprovar-textos',
  },
]
