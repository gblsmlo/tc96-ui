import type { ProjectWidget1Props } from '@tc96/blocks/widgets/project-widget/project-widget-1'

export const projectWidget1Args = {
  signal: {
    health: 'at-risk',
    reason: '3 tarefas bloqueadas e 12 dias de atraso previsto',
  },
  title: 'Aplicativo do cliente',
  update: {
    author: { id: 'camila', label: 'Camila Duarte' },
    decision: 'Lançar sem login por biometria ou esperar a loja aprovar?',
    health: 'on-track',
    posted: 'há 2 dias',
    text: 'O fluxo de pedidos entrou em teste com 20 clientes. Falta o login por biometria, que depende da aprovação da loja.',
  },
} satisfies ProjectWidget1Props
