'use client'

import { RocketLaunchIcon } from '@phosphor-icons/react'
import {
  Navbar,
  NavbarCenter,
  NavbarEnd,
  NavbarStart,
} from '@tc96/patterns/navbar/composition/navbar/navbar'
import { NavbarBrand } from '@tc96/patterns/navbar/composition/navbar-brand/navbar-brand'
import { NavbarNotifications } from '@tc96/patterns/navbar/composition/navbar-notifications/navbar-notifications'
import { NavbarUserMenu } from '@tc96/patterns/navbar/composition/navbar-user-menu/navbar-user-menu'
import { Button } from '@tc96/primitives/button'
import {
  RadioGroupPrimitive,
  RadioPrimitive,
} from '@tc96/primitives/radio-group'
import {
  SegmentedControl,
  SegmentedControlItem,
} from '@tc96/primitives/segmented-control'
import type { ReactElement } from 'react'
import { defaultNavbar8Labels } from './labels'
import type { Navbar8Props } from './types'

/**
 * Marketplace header with the brand (optionally a link), a category pill
 * group, a deploy button, a notifications popover and an avatar menu. It
 * assembles the `navbar` pattern.
 */
export function Navbar8({
  categories = [],
  category,
  homeHref,
  labels: labelsProp,
  logo,
  menu,
  name,
  notifications,
  onCategoryChange,
  onDeploy,
  onNotificationSelect,
  pending = false,
  renderLink,
  user,
}: Readonly<Navbar8Props>): ReactElement {
  const labels = { ...defaultNavbar8Labels, ...labelsProp }

  return (
    <Navbar labels={labels} renderLink={renderLink}>
      <NavbarStart>
        <NavbarBrand href={homeHref} logo={logo} name={name} />
      </NavbarStart>
      {categories.length > 0 ? (
        <NavbarCenter>
          <SegmentedControl
            aria-label={labels.categories}
            render={
              <RadioGroupPrimitive
                onValueChange={(value) => onCategoryChange?.(String(value))}
                value={category ?? ''}
              />
            }
            size="sm"
          >
            {categories.map((item) => (
              <SegmentedControlItem
                key={item.id}
                render={<RadioPrimitive.Root value={item.id} />}
              >
                {item.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </NavbarCenter>
      ) : null}
      <NavbarEnd>
        {onDeploy ? (
          <Button disabled={pending} onClick={onDeploy} size="sm">
            <RocketLaunchIcon aria-hidden="true" />
            {labels.deploy}
          </Button>
        ) : null}
        {notifications ? (
          <NavbarNotifications
            notifications={notifications.map(({ read, ...notification }) => ({
              ...notification,
              unread: !read,
            }))}
            onNotificationSelect={onNotificationSelect}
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
