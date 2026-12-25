import type { RenderLink } from '@tc96/primitives/render-anchor'
import { cn } from '@tc96/utils'
import { cloneElement, type ReactElement, type ReactNode } from 'react'

export interface DashboardLinkProps {
  /**
   * Accessible name of the link, for when its text alone is not descriptive.
   */
  'aria-label'?: string
  /** Link text. */
  children: ReactNode
  /** Extra classes merged onto the root element. */
  className?: string
  /** Link target. */
  href: string
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink: RenderLink
}

/** Inline link used inside dashboard panels. */
export function DashboardLink({
  'aria-label': ariaLabel,
  children,
  className,
  href,
  renderLink,
}: Readonly<DashboardLinkProps>) {
  const element = renderLink(href) as ReactElement<{
    'aria-label'?: string
    className?: string
  }>

  return cloneElement(
    element,
    {
      'aria-label': ariaLabel,
      className: cn(
        'rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background',
        element.props.className,
        className,
      ),
    },
    children,
  )
}
