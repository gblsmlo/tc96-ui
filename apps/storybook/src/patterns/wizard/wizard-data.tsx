import type { WizardStep } from '@tc96/patterns'
import { propertyLabels } from '../../vocabulary/pt-br/vocabulary.ts'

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
