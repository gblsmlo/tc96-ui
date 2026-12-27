import type { CrmWidget9Props } from '@tc96/blocks/widgets/crm-widget/crm-widget-9'
import { fn } from 'storybook/test'

export const crmWidget9Args = {
  alert: { label: 'Fechamento atrasado' },
  onAdvance: fn(),
  onWin: fn(),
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
} satisfies CrmWidget9Props
