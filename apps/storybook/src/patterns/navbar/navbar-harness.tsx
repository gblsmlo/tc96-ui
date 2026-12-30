import { HexagonIcon } from '@phosphor-icons/react'
import {
  Navbar,
  NavbarBrand,
  NavbarCenter,
  type NavbarCenterProps,
  NavbarEnd,
  type NavbarProps,
  NavbarRow,
  NavbarStart,
  NavbarUserMenu,
} from '@tc96/patterns'
import type { ReactNode } from 'react'
import { navbarPtBr } from './fixtures/navbar-texts.ts'
import { user } from './navbar-fixtures'

export interface ComposedNavbarProps
  extends
    Pick<NavbarProps, 'labels' | 'renderLink'>,
    Pick<NavbarCenterProps, 'align'> {
  center?: ReactNode
  end?: ReactNode
  row?: ReactNode
  start?: ReactNode
}

/** The bar with one arg for each slot; the start and the end are those of `Default` until a story replaces them. */
export function ComposedNavbar({
  align,
  center,
  end = <NavbarUserMenu user={user} />,
  row,
  start = (
    <NavbarBrand
      logo={<HexagonIcon className="size-5" weight="fill" />}
      name="Orbit"
    />
  ),
  ...navbar
}: Readonly<ComposedNavbarProps>) {
  return (
    <Navbar {...navbarPtBr} {...navbar}>
      <NavbarStart>{start}</NavbarStart>
      {center ? <NavbarCenter align={align}>{center}</NavbarCenter> : null}
      <NavbarEnd>{end}</NavbarEnd>
      {row ? <NavbarRow>{row}</NavbarRow> : null}
    </Navbar>
  )
}
