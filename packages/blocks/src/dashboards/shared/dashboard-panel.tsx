import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'

export interface DashboardPanelProps {
  /** Element rendered at the end of the panel header. */
  action?: ReactNode
  /** Content rendered inside the component. */
  children: ReactNode
  /** Extra classes merged onto the root element. */
  className?: string
  /** Heading of the panel. */
  title: string
}

/**
 * Titled card that groups a dashboard section, with an optional action in its
 * header.
 */
export function DashboardPanel({
  action,
  children,
  className,
  title,
}: Readonly<DashboardPanelProps>) {
  return (
    <Widget
      action={action}
      className={cn('min-w-0', className)}
      density="medium"
      title={title}
    >
      {children}
    </Widget>
  )
}
