'use client'

import { Button } from '@tc96/primitives/button'
import type { ReactElement } from 'react'
import type { WizardNextProps } from '../../core'
import { useWizardContext } from '../../store/wizard-context'

/** Button that moves to the step after the current one; disabled on the last step. The consumer `onClick` runs first and `event.preventDefault()` cancels the move, which is how a step validates. */
export function WizardNext({
  disabled,
  onClick,
  ...props
}: Readonly<WizardNextProps>): ReactElement {
  const { move, next } = useWizardContext('WizardNext')

  return (
    <Button
      data-slot="wizard-next"
      disabled={disabled || !next}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) move(1)
      }}
      {...props}
    />
  )
}
