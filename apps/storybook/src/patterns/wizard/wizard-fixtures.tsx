import {
  CreditCardIcon,
  FileTextIcon,
  RocketIcon,
  TagIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import type { WizardStep } from '@tc96/patterns'

export const couponSteps: WizardStep[] = [
  {
    description: 'Escolha o tipo de cupom',
    icon: <TagIcon aria-hidden="true" />,
    title: 'Tipo do cupom',
    value: 'type',
  },
  {
    description: 'Informe os dados do cupom',
    icon: <FileTextIcon aria-hidden="true" />,
    title: 'Detalhes',
    value: 'details',
  },
  {
    description: 'Limites e ofertas',
    icon: <CreditCardIcon aria-hidden="true" />,
    title: 'Uso',
    value: 'usage',
  },
  {
    description: 'Lance o cupom',
    icon: <RocketIcon aria-hidden="true" />,
    title: 'Revisão',
    value: 'review',
  },
]

export const WizardCanvas: Decorator = (Story) => (
  <div className="mx-auto w-full max-w-[800px]">
    <Story />
  </div>
)

export const wizardParameters = { layout: 'padded' } as const
