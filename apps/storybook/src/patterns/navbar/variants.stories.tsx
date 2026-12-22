import { GitBranchIcon } from '@phosphor-icons/react'
import { Navbar, NavbarSearch, NavbarSwitcher } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import {
  branchOptions,
  ComposedNavbar,
  type ComposedNavbarProps,
  searchGroups,
} from './navbar-fixtures'

const meta = preview.type<{ args: ComposedNavbarProps }>().meta({
  component: Navbar,
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedNavbar {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Navbar/Variants',
})

/** For a search that is one action among others. */
export const SearchAsButton = meta.story({
  args: { end: <NavbarSearch groups={searchGroups} /> },
})

/** For a choice that reads as a control of the page, not as part of its path. */
export const SwitcherOutline = meta.story({
  args: {
    end: (
      <NavbarSwitcher
        groups={branchOptions}
        icon={<GitBranchIcon aria-hidden="true" />}
        label="Trocar de branch, atual: main"
        value="main"
        variant="outline"
      />
    ),
  },
})
