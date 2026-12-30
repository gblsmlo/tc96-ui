import { ArrowLeftIcon, ArrowRightIcon } from '@phosphor-icons/react'
import {
  Wizard,
  WizardFooter,
  WizardNext,
  type WizardNextProps,
  WizardPrevious,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import { couponSteps } from './wizard-fixtures'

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
  const current = couponSteps.find((step) => step.value === value)

  return (
    <Wizard
      label={label}
      onValueChange={(next) => {
        onValueChange?.(next)
        setValue(next)
      }}
      steps={couponSteps.map(({ description, icon, ...step }, index) => ({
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
      steps={couponSteps}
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
