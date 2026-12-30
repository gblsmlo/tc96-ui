import { GitBranchIcon, HexagonIcon } from '@phosphor-icons/react'
import {
  Navbar,
  NavbarBrand,
  NavbarEnd,
  NavbarSearch,
  NavbarStart,
  NavbarSwitcher,
} from '@tc96/patterns'
import { useState } from 'react'
import preview from '../../../.storybook/preview'
import { navbarLabels } from './fixtures/navbar-texts.ts'
import { branchOptions, searchGroups } from './navbar-fixtures'

const meta = preview.meta({
  args: { labels: navbarLabels },
  component: Navbar,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Patterns/Navbar/Variants',
})

/** For a search that is one action among others. */
export const SearchAsButton = meta.story({
  render: (args) => (
    <Navbar {...args}>
      <NavbarStart>
        <NavbarBrand
          logo={<HexagonIcon className="size-5" weight="fill" />}
          name="Orbit"
        />
      </NavbarStart>
      <NavbarEnd>
        <NavbarSearch groups={searchGroups} />
      </NavbarEnd>
    </Navbar>
  ),
})

/** For a choice that reads as a control of the page, not as part of its path. */
export const SwitcherOutline = meta.story({
  render: function Render(args) {
    const [branch, setBranch] = useState('main')
    return (
      <Navbar {...args}>
        <NavbarStart>
          <NavbarBrand
            logo={<HexagonIcon className="size-5" weight="fill" />}
            name="Orbit"
          />
        </NavbarStart>
        <NavbarEnd>
          <NavbarSwitcher
            groups={branchOptions}
            icon={<GitBranchIcon aria-hidden="true" />}
            label={`Trocar de branch, atual: ${branch}`}
            onValueChange={setBranch}
            value={branch}
            variant="outline"
          />
        </NavbarEnd>
      </Navbar>
    )
  },
})
