import { Button, type ButtonProps } from '@tc96/primitives/button'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import type { ReactNode } from 'react'

export interface DataCollectionToolbarButtonProps {
  /** Content rendered inside the element. */
  children: ReactNode
  disabled?: boolean | undefined
  /** Called when the user clicks. */
  onClick: () => void
  /** Which collection the block shows. */
  variant?: ButtonProps['variant']
}

/** Icon or text button of a data collection toolbar. Composes `ToolbarButton`. */
export function DataCollectionToolbarButton({
  children,
  disabled,
  onClick,
  variant = 'outline',
}: Readonly<DataCollectionToolbarButtonProps>) {
  return (
    <ToolbarButton
      disabled={disabled}
      onClick={onClick}
      render={<Button type="button" variant={variant} />}
    >
      {children}
    </ToolbarButton>
  )
}
