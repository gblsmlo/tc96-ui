export const digest = {
  allUrl: 'https://acme.example/notificacoes',
  appName: 'Acme',
  settingsUrl: 'https://acme.example/ajustes/notificacoes',
  timeZone: 'America/Sao_Paulo',
}

export const notifications = [
  {
    at: new Date('2026-12-29T19:40:00Z'),
    id: 'done',
    project: 'Projeto Aurora',
    title: 'Leonardo Prado concluiu “Revisar contrato”',
    url: 'https://acme.example/tarefas/revisar-contrato',
  },
  {
    at: new Date('2026-12-29T17:15:00Z'),
    id: 'assigned',
    project: 'Site novo',
    title: 'Nara Vale passou “Escolher fotos” para você',
    url: 'https://acme.example/tarefas/escolher-fotos',
  },
  {
    at: new Date('2026-12-29T13:05:00Z'),
    id: 'file',
    project: 'Projeto Aurora',
    title: 'Marina Souza enviou “Orçamento final”',
    url: 'https://acme.example/arquivos/orcamento-final',
  },
]
