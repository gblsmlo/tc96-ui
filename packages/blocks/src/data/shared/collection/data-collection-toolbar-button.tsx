import { Button, type ButtonProps } from '@tc96/primitives/button'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import type { ReactNode } from 'react'

export interface DataCollectionToolbarButtonProps {
  /** Content rendered inside the element. */
  children: ReactNode
  /** Called when the user clicks. */
  onClick: () => void
  /** Which collection the block shows. */
  variant?: ButtonProps['variant']
}

/** Icon or text button of a data collection toolbar. Composes `ToolbarButton`. */
export function DataCollectionToolbarButton({
  children,
  onClick,
  variant = 'outline',
}: Readonly<DataCollectionToolbarButtonProps>) {
  return (
    <ToolbarButton
      onClick={onClick}
      render={<Button type="button" variant={variant} />}
    >
      {children}
    </ToolbarButton>
  )
}
