import { SidebarSimpleIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { IconButton, type IconButtonProps } from '../shared/icon-button'

/** The button that collapses, expands or opens the panel of one side. */
export function PanelToggle({
  side,
  ...props
}: Omit<IconButtonProps, 'children' | 'size' | 'variant'> & {
  side: 'left' | 'right'
}): ReactElement {
  return (
    <IconButton {...props}>
      <SidebarSimpleIcon aria-hidden="true" mirrored={side === 'right'} />
    </IconButton>
  )
}
