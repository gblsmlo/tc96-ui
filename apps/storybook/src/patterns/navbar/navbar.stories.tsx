import { HexagonIcon } from '@phosphor-icons/react'
import {
  Navbar,
  NavbarBrand,
  NavbarBreadcrumb,
  NavbarCenter,
  NavbarEnd,
  NavbarLinks,
  NavbarLinksMenu,
  NavbarMenu,
  NavbarNotifications,
  NavbarPeople,
  NavbarRow,
  NavbarSearch,
  NavbarStart,
  NavbarSwitcher,
  NavbarTitle,
  NavbarUserMenu,
} from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { searchGroups, user } from './navbar-fixtures'
import { navbarPtBr } from '../../vocabulary/pt-br/patterns/navbar.ts'

const meta = preview.meta({
  args: {
    ...navbarPtBr,
    children: (
      <>
        <NavbarStart>
          <NavbarBrand
            logo={<HexagonIcon className="size-5" weight="fill" />}
            name="Orbit"
          />
        </NavbarStart>
        <NavbarCenter>
          <NavbarSearch groups={searchGroups} variant="field" />
        </NavbarCenter>
        <NavbarEnd>
          <NavbarUserMenu user={user} />
        </NavbarEnd>
      </>
    ),
  },
  argTypes: {
    children: { control: false },
    renderLink: { control: false },
  },
  component: Navbar,
  parameters: { layout: 'fullscreen' },
  subcomponents: {
    NavbarBrand,
    NavbarBreadcrumb,
    NavbarCenter,
    NavbarEnd,
    NavbarLinks,
    NavbarLinksMenu,
    NavbarMenu,
    NavbarNotifications,
    NavbarPeople,
    NavbarRow,
    NavbarSearch,
    NavbarStart,
    NavbarSwitcher,
    NavbarTitle,
    NavbarUserMenu,
  },
  tags: ['autodocs'],
  title: 'Patterns/Navbar',
})

export const Default = meta.story()
