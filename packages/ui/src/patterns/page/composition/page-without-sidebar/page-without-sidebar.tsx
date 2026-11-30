import { Container, type ContainerProps } from '@tc96/ui/container'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface PageWithoutSidebarProps {
  children?: ReactNode
  className?: string
  header?: ReactNode
  size?: ContainerProps['size']
}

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
