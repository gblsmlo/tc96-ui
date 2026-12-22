import type { ReactElement } from 'react'
import { HeaderBreadcrumb } from '../../../header-shared/components/header-breadcrumb'
import type { NavbarBreadcrumbItem } from '../../core'
import { useNavbarContext } from '../../store/navbar-context'

export interface NavbarBreadcrumbProps {
  /** The trail; the last item is the current page and the others collapse below `md`. */
  items: NavbarBreadcrumbItem[]
}

/** The path to the current page. */
export function NavbarBreadcrumb({
  items,
}: Readonly<NavbarBreadcrumbProps>): ReactElement {
  const { labels, renderLink } = useNavbarContext('NavbarBreadcrumb')

  return (
    <HeaderBreadcrumb
      items={items}
      label={labels.breadcrumb}
      renderLink={renderLink}
    />
  )
}
