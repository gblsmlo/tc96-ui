import { cn } from '@tc96/utils'
import type { ComponentProps, ReactNode } from 'react'

export interface GridFrameProps
  extends Omit<ComponentProps<'section'>, 'title'> {
  /** Title of the element. */
  title: string
  /** Props of the toolbar. */
  toolbar: ReactNode
}

/** Frame of a data grid block: the toolbar slot, the grid and the footer, with the loading and error states. Layout only. */
export function GridFrame({
  children,
  className,
  title,
  toolbar,
  ...props
}: Readonly<GridFrameProps>) {
  return (
    <section
      aria-label={title}
      className={cn('grid gap-4', className)}
      {...props}
    >
      {toolbar}
      {children}
    </section>
  )
}
