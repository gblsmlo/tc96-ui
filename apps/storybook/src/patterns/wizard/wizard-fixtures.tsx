import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CreditCardIcon,
  FileTextIcon,
  RocketIcon,
  TagIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  Wizard,
  WizardFooter,
  WizardNext,
  type WizardNextProps,
  WizardPrevious,
  type WizardStep,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'

const steps: WizardStep[] = [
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

export interface WizardStoryArgs {
  descriptions: boolean
  icons: boolean
  label: string
  lockedSteps: boolean
  onNext?: WizardNextProps['onClick']
  onValueChange?: (value: string) => void
  value: string
}

export const wizardArgs: WizardStoryArgs = {
  descriptions: true,
  icons: true,
  label: 'Etapas do cupom',
  lockedSteps: false,
  value: 'details',
}

export const wizardArgTypes = {
  lockedSteps: {
    description: 'Disables the last two steps in the navigation.',
  },
  value: {
    control: 'inline-radio',
    options: steps.map((step) => step.value),
  },
} as const

export const WizardCanvas: Decorator = (Story) => (
  <div className="mx-auto w-full max-w-[800px]">
    <Story />
  </div>
)

export const wizardParameters = { layout: 'padded' } as const

export function ComposedWizard({
  descriptions,
  icons,
  label,
  lockedSteps,
  onNext,
  onValueChange,
  value: initialValue,
}: Readonly<WizardStoryArgs>) {
  const [value, setValue] = useState(initialValue)
  const current = steps.find((step) => step.value === value)

  return (
    <Wizard
      label={label}
      onValueChange={(next) => {
        onValueChange?.(next)
        setValue(next)
      }}
      steps={steps.map(({ description, icon, ...step }, index) => ({
        ...step,
        ...(descriptions ? { description } : {}),
        ...(icons ? { icon } : {}),
        disabled: lockedSteps && index > 1,
      }))}
      value={value}
    >
      <div className="flex min-h-40 flex-col gap-1">
        <h2 className="font-semibold text-lg">{current?.title}</h2>
        <p className="text-muted-foreground text-sm">{current?.description}</p>
      </div>
      <WizardFooter>
        <WizardPrevious>
          <ArrowLeftIcon aria-hidden="true" />
          Anterior
        </WizardPrevious>
        {value === 'review' ? (
          <Button>Criar cupom</Button>
        ) : (
          <WizardNext onClick={onNext}>
            Próximo
            <ArrowRightIcon aria-hidden="true" />
          </WizardNext>
        )}
      </WizardFooter>
    </Wizard>
  )
}

export function ReviewWithEditButton() {
  const [value, setValue] = useState('review')

  return (
    <Wizard
      label={wizardArgs.label}
      onValueChange={setValue}
      steps={steps}
      value={value}
    >
      {value === 'review' ? (
        <WizardFooter>
          <Button onClick={() => setValue('type')} variant="outline">
            Editar tipo
          </Button>
        </WizardFooter>
      ) : (
        <p>Conteúdo</p>
      )}
    </Wizard>
  )
}
