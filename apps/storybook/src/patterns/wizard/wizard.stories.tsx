import { ArrowLeftIcon, ArrowRightIcon } from '@phosphor-icons/react'
import {
  Wizard,
  WizardFooter,
  WizardNext,
  WizardPrevious,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { couponSteps, WizardCanvas, wizardParameters } from './wizard-fixtures'

const meta = preview.meta({
  args: {
    label: 'Etapas do cupom',
    onValueChange: fn(),
    steps: couponSteps,
    value: 'details',
  },
  component: Wizard,
  decorators: [WizardCanvas],
  parameters: { ...wizardParameters, controls: { disable: true } },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    const current = args.steps.find((step) => step.value === value)
    return (
      <Wizard
        {...args}
        onValueChange={(next) => {
          setValue(next)
          onValueChange(next)
        }}
        value={value}
      >
        <div className="flex min-h-40 flex-col gap-1">
          <h2 className="font-semibold text-lg">{current?.title}</h2>
          <p className="text-muted-foreground text-sm">
            {current?.description}
          </p>
        </div>
        <WizardFooter>
          <WizardPrevious>
            <ArrowLeftIcon aria-hidden="true" />
            Anterior
          </WizardPrevious>
          {value === 'review' ? (
            <Button>Criar cupom</Button>
          ) : (
            <WizardNext>
              Próximo
              <ArrowRightIcon aria-hidden="true" />
            </WizardNext>
          )}
        </WizardFooter>
      </Wizard>
    )
  },
  subcomponents: { WizardFooter, WizardNext, WizardPrevious },
  tags: ['autodocs'],
  title: 'Patterns/Wizard',
})

export const Default = meta.story()
