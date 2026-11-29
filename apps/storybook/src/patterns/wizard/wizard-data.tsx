import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import type { WizardStep } from '@tc96/ui/patterns'

export const behaviorSteps: WizardStep[] = [
  {
    description: 'Escolha o tipo',
    icon: <svg aria-hidden="true" data-testid="type-icon" />,
    title: propertyLabels.type,
    value: 'type',
  },
  { description: 'Informe os dados', title: 'Detalhes', value: 'details' },
  { disabled: true, title: 'Revisão', value: 'review' },
]
