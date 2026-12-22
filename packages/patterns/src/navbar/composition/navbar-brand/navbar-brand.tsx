import type { ReactElement, ReactNode } from 'react'
import { MergedLink } from '../../components/merged-link'
import { useNavbarContext } from '../../store/navbar-context'

export interface NavbarBrandProps {
  /** Turns the brand into a link, usually to the home page. */
  href?: string
  /** The logo, before the name. The name is the text, so the logo needs no accessible name. */
  logo?: ReactNode
  /** Name of the product. */
  name: string
}

const brandClassName = 'flex min-w-0 items-center gap-2 font-semibold text-sm'

/** The logo and the name of the product. */
export function NavbarBrand({
  href,
  logo,
  name,
}: Readonly<NavbarBrandProps>): ReactElement {
  const { renderLink } = useNavbarContext('NavbarBrand')
  const brand = (
    <>
      {logo ? (
        <span aria-hidden="true" className="flex shrink-0 items-center">
          {logo}
        </span>
      ) : null}
      <span className="truncate">{name}</span>
    </>
  )
  if (!href) return <div className={brandClassName}>{brand}</div>

  return (
    <MergedLink className={brandClassName} href={href} renderLink={renderLink}>
      {brand}
    </MergedLink>
  )
}
