import { Button, type ButtonProps } from '@tc96/ui/button'
import { CollectionToolbar } from '@tc96/ui/patterns/toolbar/components/collection-toolbar'
import { ToolbarButton } from '@tc96/ui/toolbar'
import type { ReactNode } from 'react'

export interface GridToolbarProps {
  /** The 'aria-label' of the component. */
  'aria-label': string
  /** Content of the left toolbar slot. */
  left?: ReactNode
  /** Content of the right toolbar slot. */
  right?: ReactNode
}

/** Toolbar of a data grid block: the heading on the left, the search and settings on the right. Composes the collection toolbar pattern. */
export function GridToolbar(props: Readonly<GridToolbarProps>) {
  return <CollectionToolbar className="min-h-14 flex-wrap gap-y-3" {...props} />
}

export interface GridToolbarButtonProps {
  /** Content rendered inside the element. */
  children: ReactNode
  /** Disables the control. */
  disabled?: boolean
  /** Called when the user clicks. */
  onClick: () => void
  /** Which collection the block shows. */
  variant?: ButtonProps['variant']
}

/** Button of a data grid toolbar. Composes `ToolbarButton`. */
export function GridToolbarButton({
  children,
  disabled,
  onClick,
  variant = 'outline',
}: Readonly<GridToolbarButtonProps>) {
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
