import { HexagonIcon } from '@phosphor-icons/react'
import {
  Navbar,
  NavbarBrand,
  NavbarCenter,
  NavbarEnd,
  NavbarSearch,
  NavbarStart,
  NavbarUserMenu,
} from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { navbarLabels } from './fixtures/navbar-texts.ts'
import { searchGroups, user } from './navbar-fixtures'

const meta = preview.meta({
  args: { labels: navbarLabels },
  component: Navbar,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Patterns/Navbar/Layouts',
})

/** For content that belongs with the start, such as the links of a site beside its brand. */
export const CenterAtStart = meta.story({
  render: (args) => (
    <Navbar {...args}>
      <NavbarStart>
        <NavbarBrand
          logo={<HexagonIcon className="size-5" weight="fill" />}
          name="Orbit"
        />
      </NavbarStart>
      <NavbarCenter align="start">
        <NavbarSearch groups={searchGroups} variant="field" />
      </NavbarCenter>
      <NavbarEnd>
        <NavbarUserMenu user={user} />
      </NavbarEnd>
    </Navbar>
  ),
})

/** For a control tied to the actions at the end, such as an address or a filter. */
export const CenterAtEnd = meta.story({
  render: (args) => (
    <Navbar {...args}>
      <NavbarStart>
        <NavbarBrand
          logo={<HexagonIcon className="size-5" weight="fill" />}
          name="Orbit"
        />
      </NavbarStart>
      <NavbarCenter align="end">
        <NavbarSearch groups={searchGroups} variant="field" />
      </NavbarCenter>
      <NavbarEnd>
        <NavbarUserMenu user={user} />
      </NavbarEnd>
    </Navbar>
  ),
})
