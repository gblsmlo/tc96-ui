import { CaretDownIcon } from '@phosphor-icons/react'
import {
  Navbar,
  NavbarEnd,
  NavbarStart,
} from '@tc96/patterns/navbar/composition/navbar/navbar'
import { NavbarBreadcrumb } from '@tc96/patterns/navbar/composition/navbar-breadcrumb/navbar-breadcrumb'
import { NavbarPeople } from '@tc96/patterns/navbar/composition/navbar-people/navbar-people'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Group } from '@tc96/primitives/group'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import type { ReactElement } from 'react'
import { defaultNavbar5Labels } from './labels'
import type { Navbar5Props, Navbar5Status } from './types'

const statusVariant = {
  changed: 'warning',
  draft: 'secondary',
  published: 'success',
} as const satisfies Record<Navbar5Status, string>

/**
 * Page editor header with a breadcrumb trail, a collaborator avatar stack, the
 * publication status badge and a publish button with an optional menu of extra
 * publish actions. It assembles the `navbar` pattern.
 */
export function Navbar5({
  actions = [],
  breadcrumb,
  labels: labelsProp,
  maxPeople = 3,
  onPublish,
  onPublishAction,
  pending = false,
  people = [],
  renderLink,
  status,
}: Readonly<Navbar5Props>): ReactElement {
  const labels = {
    ...defaultNavbar5Labels,
    ...labelsProp,
    status: { ...defaultNavbar5Labels.status, ...labelsProp?.status },
  }
  const showActions = actions.length > 0 && onPublishAction

  return (
    <Navbar
      labels={{
        breadcrumb: labels.breadcrumb,
        people: labels.people,
        peopleOverflow: labels.overflow,
      }}
      renderLink={renderLink}
    >
      <NavbarStart>
        <NavbarBreadcrumb items={breadcrumb} />
      </NavbarStart>
      <NavbarEnd>
        <NavbarPeople
          max={maxPeople}
          people={people.map(({ id, image, name }) => ({
            avatarUrl: image,
            id,
            name,
          }))}
        />
        <Badge data-status={status} variant={statusVariant[status]}>
          {labels.status[status]}
        </Badge>
        {onPublish ? (
          <Group>
            <Button disabled={pending} onClick={onPublish} size="sm">
              {labels.publish}
            </Button>
            {showActions ? (
              <Menu>
                <MenuTrigger
                  aria-label={labels.publishActions}
                  disabled={pending}
                  render={<Button size="icon-sm" />}
                >
                  <CaretDownIcon aria-hidden="true" />
                </MenuTrigger>
                <MenuPopup align="end">
                  {actions.map((action) => (
                    <MenuItem
                      key={action.id}
                      onClick={() => onPublishAction(action.id)}
                      variant={action.destructive ? 'destructive' : undefined}
                    >
                      {action.label}
                    </MenuItem>
                  ))}
                </MenuPopup>
              </Menu>
            ) : null}
          </Group>
        ) : null}
      </NavbarEnd>
    </Navbar>
  )
}
