import { ArrowRightIcon } from '@phosphor-icons/react'
import {
  Navbar,
  NavbarCenter,
  NavbarEnd,
  NavbarStart,
} from '@tc96/patterns/navbar/composition/navbar/navbar'
import { NavbarBrand } from '@tc96/patterns/navbar/composition/navbar-brand/navbar-brand'
import {
  NavbarLinks,
  NavbarLinksMenu,
} from '@tc96/patterns/navbar/composition/navbar-links/navbar-links'
import { Button } from '@tc96/primitives/button'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import type { ReactElement } from 'react'
import { defaultNavbar12Labels } from './labels'
import type { Navbar12Props } from './types'

/**
 * Marketing site header with a logo, top-level links and mega menus, a call to
 * action and a sheet navigation for small screens. Menus open on hover too when
 * `openOnHover` is set. It assembles the `navbar` pattern; links are built by
 * `renderLink`.
 */
export function Navbar12({
  cta,
  homeHref = '/',
  items,
  labels,
  logo,
  name,
  openOnHover = false,
  renderLink = renderAnchor,
}: Readonly<Navbar12Props>): ReactElement {
  return (
    <Navbar
      labels={{ ...defaultNavbar12Labels, ...labels }}
      renderLink={renderLink}
    >
      <NavbarStart>
        <NavbarBrand href={homeHref} logo={logo} name={name} />
      </NavbarStart>
      <NavbarCenter align="start">
        <NavbarLinks items={items} openOnHover={openOnHover} />
      </NavbarCenter>
      <NavbarEnd>
        {cta ? (
          <Button className="group" render={renderLink(cta.href)} size="sm">
            {cta.label}
            <ArrowRightIcon
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-focus-visible:translate-x-0"
            />
          </Button>
        ) : null}
        <NavbarLinksMenu items={items} />
      </NavbarEnd>
    </Navbar>
  )
}
