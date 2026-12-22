'use client'

import { ArrowsClockwiseIcon } from '@phosphor-icons/react'
import {
  Navbar,
  NavbarCenter,
  NavbarEnd,
  NavbarStart,
} from '@tc96/patterns/navbar/composition/navbar/navbar'
import { NavbarBrand } from '@tc96/patterns/navbar/composition/navbar-brand/navbar-brand'
import { NavbarSwitcher } from '@tc96/patterns/navbar/composition/navbar-switcher/navbar-switcher'
import { NavbarUserMenu } from '@tc96/patterns/navbar/composition/navbar-user-menu/navbar-user-menu'
import { Badge } from '@tc96/primitives/badge'
import { Tabs, TabsList, TabsTab } from '@tc96/primitives/tabs'
import type { ReactElement } from 'react'
import { defaultNavbar11Labels } from './labels'
import type { Navbar11Props } from './types'

/**
 * Documentation header with the brand, section tabs, a source switcher, a
 * version badge and an avatar menu. It assembles the `navbar` pattern.
 */
export function Navbar11({
  labels: labelsProp,
  logo,
  menu,
  name,
  onSectionChange,
  onSourceChange,
  section,
  sections = [],
  source = '',
  sources = [],
  user,
  version,
}: Readonly<Navbar11Props>): ReactElement {
  const labels = { ...defaultNavbar11Labels, ...labelsProp }
  const currentSource = sources.find((item) => item.id === source)

  return (
    <Navbar labels={{ account: labels.account }}>
      <NavbarStart>
        <NavbarBrand logo={logo} name={name} />
        {version ? (
          <Badge className="hidden sm:inline-flex" variant="outline">
            {version}
          </Badge>
        ) : null}
      </NavbarStart>
      {sections.length > 0 && onSectionChange ? (
        <NavbarCenter>
          <Tabs
            onValueChange={(value) => onSectionChange(String(value))}
            value={section}
          >
            <TabsList aria-label={labels.sectionNavigation} size="sm">
              {sections.map((item) => (
                <TabsTab key={item.id} value={item.id}>
                  {item.label}
                </TabsTab>
              ))}
            </TabsList>
          </Tabs>
        </NavbarCenter>
      ) : null}
      <NavbarEnd>
        {sources.length > 0 && onSourceChange ? (
          <NavbarSwitcher
            groups={[{ label: labels.sourceGroup, options: sources }]}
            icon={<ArrowsClockwiseIcon aria-hidden="true" />}
            label={labels.sourceTrigger(currentSource?.label ?? '')}
            onValueChange={onSourceChange}
            value={source}
            variant="outline"
          />
        ) : null}
        {user ? (
          <NavbarUserMenu
            user={{
              avatarUrl: user.image,
              email: user.email,
              name: user.name,
            }}
          >
            {menu}
          </NavbarUserMenu>
        ) : null}
      </NavbarEnd>
    </Navbar>
  )
}
