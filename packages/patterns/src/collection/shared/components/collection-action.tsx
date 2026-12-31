'use client'

import { Button } from '@tc96/primitives/button'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import type { ReactElement } from 'react'
import { usePatternTexts } from '../../../locale/use-pattern-texts'
import { defaultCollectionToolbarTexts } from '../../../collection-toolbar/lib/texts'

export interface ActionProps {
  /** Extra classes for the button. */
  className?: string
  /** Disables the action. */
  disabled?: boolean
  /** Text of the button. Defaults to `Add`. */
  label?: string
  /** Called when the button is pressed. */
  onClick: () => void
}

/** Primary action of the collection toolbar, such as creating a record. */
export function Action({
  className,
  disabled = false,
  label: labelProp,
  onClick,
}: Readonly<ActionProps>): ReactElement {
  const texts = usePatternTexts(
    'collectionToolbar',
    defaultCollectionToolbarTexts,
  )
  const label = labelProp ?? texts.add
  return (
    <ToolbarButton
      disabled={disabled}
      onClick={onClick}
      render={
        <Button
          className={className}
          disabled={disabled}
          type="button"
          variant="default"
        />
      }
    >
      {label}
    </ToolbarButton>
  )
}
