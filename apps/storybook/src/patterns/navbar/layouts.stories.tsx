import { Navbar, NavbarSearch } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import {
  ComposedNavbar,
  type ComposedNavbarProps,
  searchGroups,
} from './navbar-fixtures'

const meta = preview.type<{ args: ComposedNavbarProps }>().meta({
  args: { center: <NavbarSearch groups={searchGroups} variant="field" /> },
  component: Navbar,
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedNavbar {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Navbar/Layouts',
})

/** For content that belongs with the start, such as the links of a site beside its brand. */
export const CenterAtStart = meta.story({ args: { align: 'start' } })

/** For a control tied to the actions at the end, such as an address or a filter. */
export const CenterAtEnd = meta.story({ args: { align: 'end' } })
