import { SidebarSimpleIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import type { ComponentProps, ReactElement } from 'react'

/** The button that hides or shows the panel of one side. */
export function PanelToggle({
  label,
  side,
  ...props
}: Omit<
  ComponentProps<typeof Button>,
  'aria-label' | 'children' | 'size' | 'variant'
> & {
  /** Says what the button will do. */
  label: string
  side: 'left' | 'right'
}): ReactElement {
  return (
    <Button {...props} aria-label={label} size="icon-sm" variant="ghost">
      <SidebarSimpleIcon aria-hidden="true" mirrored={side === 'right'} />
    </Button>
  )
}
