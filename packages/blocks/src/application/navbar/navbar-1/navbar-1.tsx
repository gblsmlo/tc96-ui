'use client'

import { ShareNetworkIcon } from '@phosphor-icons/react'
import {
  Navbar,
  NavbarEnd,
  NavbarStart,
} from '@tc96/patterns/navbar/composition/navbar/navbar'
import { NavbarBreadcrumb } from '@tc96/patterns/navbar/composition/navbar-breadcrumb/navbar-breadcrumb'
import { NavbarMenu } from '@tc96/patterns/navbar/composition/navbar-menu/navbar-menu'
import { NavbarPeople } from '@tc96/patterns/navbar/composition/navbar-people/navbar-people'
import { Button } from '@tc96/primitives/button'
import type { ReactElement } from 'react'
import { defaultNavbar1Labels } from './labels'
import type { Navbar1Props } from './types'

/**
 * Page header bar with a breadcrumb trail on the start side and, on the end
 * side, an optional status slot, a collaborator avatar stack, an overflow menu
 * and a share button. It assembles the `navbar` pattern; it never fetches or
 * navigates by itself.
 */
export function Navbar1({
  breadcrumbs,
  collaborators = [],
  labels,
  menu,
  onShare,
  renderLink,
  status,
}: Readonly<Navbar1Props>): ReactElement {
  const texts = { ...defaultNavbar1Labels, ...labels }

  return (
    <Navbar
      labels={{
        actions: texts.menu,
        breadcrumb: texts.breadcrumb,
        people: texts.collaborators(collaborators.length),
      }}
      renderLink={renderLink}
    >
      <NavbarStart>
        <NavbarBreadcrumb items={breadcrumbs} />
      </NavbarStart>
      <NavbarEnd>
        {status}
        <NavbarPeople max={4} people={collaborators} />
        {menu ? <NavbarMenu>{menu}</NavbarMenu> : null}
        {onShare ? (
          <Button onClick={onShare} size="sm">
            <ShareNetworkIcon aria-hidden="true" />
            <span className="max-sm:sr-only">{texts.share}</span>
          </Button>
        ) : null}
      </NavbarEnd>
    </Navbar>
  )
}
