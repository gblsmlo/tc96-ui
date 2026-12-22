import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@tc96/primitives/breadcrumb'
import type { RenderLink } from '@tc96/primitives/render-anchor'
import { Fragment, type ReactElement } from 'react'
import type { HeaderBreadcrumbItem } from '../core'

interface HeaderBreadcrumbProps {
  items: HeaderBreadcrumbItem[]
  label: string
  renderLink: RenderLink
}

export function HeaderBreadcrumb({
  items,
  label,
  renderLink,
}: Readonly<HeaderBreadcrumbProps>): ReactElement {
  return (
    <Breadcrumb aria-label={label} className="min-w-0">
      <BreadcrumbList className="flex-nowrap">
        {items.map((item, index) => {
          const current = index === items.length - 1
          return (
            <Fragment key={`${index}-${item.label}`}>
              <BreadcrumbItem
                className={
                  current ? 'min-w-0' : 'hidden shrink-0 md:inline-flex'
                }
              >
                {item.icon}
                {current ? (
                  <BreadcrumbPage className="truncate">
                    {item.label}
                  </BreadcrumbPage>
                ) : null}
                {!current && item.href ? (
                  <BreadcrumbLink render={renderLink(item.href)}>
                    {item.label}
                  </BreadcrumbLink>
                ) : null}
                {!current && !item.href ? item.label : null}
              </BreadcrumbItem>
              {current ? null : (
                <BreadcrumbSeparator className="hidden md:inline-flex" />
              )}
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
