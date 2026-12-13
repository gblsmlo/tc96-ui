import type { ButtonProps } from '@tc96/primitives/button'
import type { ComponentProps, ReactNode } from 'react'

/** Every status a step can have. */
export const wizardStepStatuses = ['complete', 'current', 'upcoming'] as const

/** Position of a step against the current one. */
export type WizardStepStatus = (typeof wizardStepStatuses)[number]

/** One step of a `Wizard`. */
export interface WizardStep {
  /** Text shown under the title in the nav. */
  description?: ReactNode
  /** Makes the nav button unreachable; `WizardPrevious` and `WizardNext` can still move onto the step. */
  disabled?: boolean
  /** Indicator of the step; without it the indicator shows a check once complete and the step number otherwise. */
  icon?: ReactNode
  /** Name of the step; it also names the panel while the step is current. */
  title: ReactNode
  /** Identifies the step; `Wizard` `value` holds it. */
  value: string
}

/** Props of `Wizard`. */
export interface WizardProps {
  /** Content of the current step, and the footer; rendered inside the panel card. */
  children?: ReactNode
  /** Classes added to the root element. */
  className?: string
  /** Accessible name of the steps `nav`; the wizard has no default copy. */
  label: string
  /** Called with the step the user picked in the nav or moved to with `WizardPrevious` and `WizardNext`; the consumer owns the current step. */
  onValueChange: (value: string) => void
  /** The steps in order. */
  steps: readonly WizardStep[]
  /** Value of the current step. */
  value: string
}

/** Props of `WizardFooter`; it takes every prop of a `div`. */
export type WizardFooterProps = ComponentProps<'div'>

/** Props of `WizardPrevious`; it takes every prop of the COSS `Button`. */
export type WizardPreviousProps = ButtonProps

/** Props of `WizardNext`; it takes every prop of the COSS `Button`. */
export type WizardNextProps = ButtonProps

/** Status of a step against the current value: `complete` before it, `current` at it and `upcoming` after it or when either value is not a step. */
export function wizardStepStatus(
  steps: readonly WizardStep[],
  value: string,
  stepValue: string,
): WizardStepStatus {
  const current = steps.findIndex((step) => step.value === value)
  const index = steps.findIndex((step) => step.value === stepValue)
  if (index < 0 || current < 0 || index > current) return 'upcoming'
  return index === current ? 'current' : 'complete'
}

/** The step before (`-1`) or after (`1`) the current value, or `undefined` when there is none or the value is not a step. */
export function adjacentWizardStep(
  steps: readonly WizardStep[],
  value: string,
  offset: -1 | 1,
): WizardStep | undefined {
  const current = steps.findIndex((step) => step.value === value)
  if (current < 0) return undefined
  return steps[current + offset]
}
