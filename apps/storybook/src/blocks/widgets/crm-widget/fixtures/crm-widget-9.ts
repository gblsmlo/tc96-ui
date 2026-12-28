import type { CrmWidget9Props } from '@tc96/blocks/widgets/crm-widget/crm-widget-9'

export const crmWidget9Data = {
  alert: { label: 'Fechamento atrasado' },
  stage: 'proposal',
  stages: [
    { id: 'new', label: 'Novo' },
    { id: 'screening', label: 'Triagem' },
    { id: 'meeting', label: 'Reunião' },
    { id: 'proposal', label: 'Proposta' },
    { id: 'negotiation', label: 'Negociação' },
  ],
  stats: [
    { id: 'inStage', label: 'Na etapa', value: '12 dias' },
    { id: 'close', label: 'Atraso', value: '3 dias' },
  ],
  title: 'Andamento',
} satisfies Partial<CrmWidget9Props>
