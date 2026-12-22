import {
  FunnelSimpleIcon,
  HouseIcon,
  SortAscendingIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import {
  Navbar,
  NavbarEnd,
  NavbarStart,
} from '@tc96/patterns/navbar/composition/navbar/navbar'
import { NavbarBreadcrumb } from '@tc96/patterns/navbar/composition/navbar-breadcrumb/navbar-breadcrumb'
import { NavbarMenu } from '@tc96/patterns/navbar/composition/navbar-menu/navbar-menu'
import { NavbarPeople } from '@tc96/patterns/navbar/composition/navbar-people/navbar-people'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@tc96/primitives/menu'
import type { ReactElement } from 'react'
import { defaultNavbar6Labels } from './labels'
import type { Navbar6Props } from './types'

/**
 * Board header with a breadcrumb trail, a collaborator avatar stack, sort and
 * filter menus, an invite button and an overflow menu. Every control renders
 * only when its props are provided. It assembles the `navbar` pattern; sorting
 * and filtering are controlled by the consumer.
 */
export function Navbar6({
  breadcrumb,
  filterOptions = [],
  filters = [],
  labels: labelsProp,
  maxPeople = 3,
  menu,
  onFiltersChange,
  onInvite,
  onSortChange,
  people = [],
  renderLink,
  sort,
  sortOptions = [],
}: Readonly<Navbar6Props>): ReactElement {
  const labels = { ...defaultNavbar6Labels, ...labelsProp }
  const filterActive = filters.length > 0
  const toggleFilter = (id: string, checked: boolean) =>
    onFiltersChange?.(
      checked ? [...filters, id] : filters.filter((current) => current !== id),
    )

  return (
    <Navbar
      labels={{
        actions: labels.menu,
        breadcrumb: labels.breadcrumb,
        people: labels.people,
        peopleOverflow: labels.overflow,
      }}
      renderLink={renderLink}
    >
      <NavbarStart>
        <NavbarBreadcrumb
          items={breadcrumb.map(({ href, label }, index) => ({
            href,
            icon: index === 0 ? <HouseIcon aria-hidden="true" /> : undefined,
            label,
          }))}
        />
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
        {onInvite ? (
          <Button onClick={onInvite} size="sm" variant="outline">
            <UserPlusIcon aria-hidden="true" />
            <span className="max-sm:sr-only">{labels.invite}</span>
          </Button>
        ) : null}
        {filterOptions.length > 0 && onFiltersChange ? (
          <Menu>
            <MenuTrigger
              render={
                <Button
                  aria-label={labels.filter}
                  data-active={filterActive ? '' : undefined}
                  size="icon-sm"
                  variant={filterActive ? 'secondary' : 'ghost'}
                />
              }
            >
              <FunnelSimpleIcon aria-hidden="true" />
            </MenuTrigger>
            <MenuPopup align="end" className="min-w-48">
              <MenuGroup>
                <MenuGroupLabel>{labels.filterTitle}</MenuGroupLabel>
                {filterOptions.map((option) => (
                  <MenuCheckboxItem
                    checked={filters.includes(option.id)}
                    key={option.id}
                    onCheckedChange={(checked) =>
                      toggleFilter(option.id, checked)
                    }
                  >
                    {option.label}
                  </MenuCheckboxItem>
                ))}
              </MenuGroup>
            </MenuPopup>
          </Menu>
        ) : null}
        {sortOptions.length > 0 && onSortChange ? (
          <Menu>
            <MenuTrigger
              render={
                <Button
                  aria-label={labels.sort}
                  size="icon-sm"
                  variant="ghost"
                />
              }
            >
              <SortAscendingIcon aria-hidden="true" />
            </MenuTrigger>
            <MenuPopup align="end" className="min-w-48">
              <MenuGroup>
                <MenuGroupLabel>{labels.sortTitle}</MenuGroupLabel>
                <MenuRadioGroup
                  onValueChange={(next) => onSortChange(String(next))}
                  value={sort}
                >
                  {sortOptions.map((option) => (
                    <MenuRadioItem
                      closeOnClick
                      key={option.id}
                      value={option.id}
                    >
                      {option.label}
                    </MenuRadioItem>
                  ))}
                </MenuRadioGroup>
              </MenuGroup>
            </MenuPopup>
          </Menu>
        ) : null}
        {menu ? <NavbarMenu>{menu}</NavbarMenu> : null}
      </NavbarEnd>
    </Navbar>
  )
}
