import { Card } from '@tc96/primitives/card'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement } from 'react'

/** Props of `WidgetShell`; the same as `Card`. */
export interface WidgetShellProps extends ComponentProps<typeof Card> {}

/**
 * Card frame every widget mounts on, rendered as a `section` with a
 * transparent border.
 */
export function WidgetShell({
  className,
  render = <section />,
  ...props
}: Readonly<WidgetShellProps>): ReactElement {
  return (
    <Card
      className={cn('min-w-0 border-transparent', className)}
      render={render}
      {...props}
    />
  )
}
