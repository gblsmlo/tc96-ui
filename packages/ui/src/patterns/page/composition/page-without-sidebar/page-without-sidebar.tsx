import { Container, type ContainerProps } from '@tc96/ui/container'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface PageWithoutSidebarProps {
  /** The page content, rendered in a `main` container. */
  children?: ReactNode
  /** Classes merged on the root, which is at least the viewport height. */
  className?: string
  /** Content of a `header` container above the main one; nothing renders when it is empty. */
  header?: ReactNode
  /** Width of both containers, as the `size` of `Container`. */
  size?: ContainerProps['size']
}

/** A page shell without a sidebar: an optional header container above a main container, both centered at the same width. */
export function PageWithoutSidebar({
  children,
  className,
  header,
  size,
}: Readonly<PageWithoutSidebarProps>): ReactElement {
  return (
    <div className={cn('flex min-h-svh flex-col', className)}>
      {header ? (
        <Container className="shrink-0" render={<header />} size={size}>
          {header}
        </Container>
      ) : null}
      <Container className="flex-1" render={<main />} size={size}>
        {children}
      </Container>
    </div>
  )
}
