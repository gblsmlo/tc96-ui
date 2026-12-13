import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@tc96/primitives/breadcrumb'
import { Fragment, type ReactElement } from 'react'
import type { NavbarBreadcrumbItem, NavbarRenderLink } from './types'

export interface NavbarBreadcrumbProps {
  /** Trail items; the last one is the current page. */
  items: NavbarBreadcrumbItem[]
  /** Accessible name of the breadcrumb navigation. */
  label: string
  /** Builds the link element of each item that has an `href`. */
  renderLink: NavbarRenderLink
}

/**
 * Breadcrumb trail used by the navbars; the last item renders as the current
 * page and items with an `href` render as links built by `renderLink`.
 */
export function NavbarBreadcrumb({
  items,
  label,
  renderLink,
}: Readonly<NavbarBreadcrumbProps>): ReactElement {
  return (
    <Breadcrumb aria-label={label}>
      <BreadcrumbList>
        {items.map((item, index) => {
          const current = index === items.length - 1
          return (
            <Fragment key={`${index}-${item.label}`}>
              <BreadcrumbItem>
                {current ? <BreadcrumbPage>{item.label}</BreadcrumbPage> : null}
                {!current && item.href ? (
                  <BreadcrumbLink render={renderLink(item.href)}>
                    {item.label}
                  </BreadcrumbLink>
                ) : null}
                {!current && !item.href ? item.label : null}
              </BreadcrumbItem>
              {current ? null : <BreadcrumbSeparator />}
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
