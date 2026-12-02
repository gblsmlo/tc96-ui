import { Button, type ButtonProps } from '@tc96/ui/button'
import { CollectionToolbar } from '@tc96/ui/patterns/toolbar/components/collection-toolbar'
import { ToolbarButton } from '@tc96/ui/toolbar'
import type { ReactNode } from 'react'

export interface TableToolbarProps {
  /** The 'aria-label' of the component. */
  'aria-label': string
  /** Content of the left toolbar slot. */
  left?: ReactNode
  /** Content of the right toolbar slot. */
  right?: ReactNode
}

/** Toolbar of a data table block: the heading on the left, the search and settings on the right. Composes the collection toolbar pattern. */
export function TableToolbar(props: Readonly<TableToolbarProps>) {
  return <CollectionToolbar className="min-h-14 flex-wrap gap-y-3" {...props} />
}

export interface TableToolbarButtonProps {
  /** Content rendered inside the element. */
  children: ReactNode
  /** Disables the control. */
  disabled?: boolean
  /** Called when the user clicks. */
  onClick: () => void
  /** Which collection the block shows. */
  variant?: ButtonProps['variant']
}

/** Button of a data table toolbar. Composes `ToolbarButton`. */
export function TableToolbarButton({
  children,
  disabled,
  onClick,
  variant = 'outline',
}: Readonly<TableToolbarButtonProps>) {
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
