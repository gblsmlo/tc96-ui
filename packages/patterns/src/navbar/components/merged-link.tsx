import { cn } from '@tc96/utils'
import {
  cloneElement,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import type { NavbarRenderLink } from '../core'

interface LinkElementProps {
  className?: string
  onClick?: (event: MouseEvent<HTMLElement>) => void
}

interface MergedLinkProps {
  children: ReactNode
  className: string
  href: string
  onSelect?: () => void
  renderLink: NavbarRenderLink
}

export function MergedLink({
  children,
  className,
  href,
  onSelect,
  renderLink,
}: Readonly<MergedLinkProps>): ReactElement {
  const element = renderLink(href) as ReactElement<LinkElementProps>

  return cloneElement(
    element,
    {
      className: cn(
        'rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring',
        element.props.className,
        className,
      ),
      onClick: (event) => {
        element.props.onClick?.(event)
        onSelect?.()
      },
    },
    children,
  )
}
