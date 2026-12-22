import { Button } from '@tc96/primitives/button'
import { MenuItem } from '@tc96/primitives/menu'
import {
  Navbar,
  NavbarBrand,
  NavbarBreadcrumb,
  NavbarLinks,
  NavbarLinksMenu,
  NavbarMenu,
  NavbarNotifications,
  NavbarPeople,
  NavbarSearch,
  NavbarSwitcher,
  NavbarTitle,
} from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import {
  breadcrumbs,
  ComposedNavbar,
  type ComposedNavbarProps,
  environmentOptions,
  notifications,
  people,
  projectOptions,
  searchGroups,
  siteLinks,
} from './navbar-fixtures'

const meta = preview.type<{ args: ComposedNavbarProps }>().meta({
  component: Navbar,
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedNavbar {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Navbar/Layouts',
})

/** For a page inside a project, where the path is what identifies it. */
export const BreadcrumbAtStart = meta.story({
  args: { start: <NavbarBreadcrumb items={breadcrumbs} /> },
})

/** For an editor: the document name and when it was saved. */
export const TitleAtStart = meta.story({
  args: {
    start: (
      <NavbarTitle description="Salvo há 2 minutos">
        Fluxo de boas-vindas
      </NavbarTitle>
    ),
  },
})

/** For an app whose pages depend on the project and the environment. */
export const SwitchersAtStart = meta.story({
  args: {
    start: (
      <>
        <NavbarSwitcher
          groups={projectOptions}
          label="Projeto: Atlas"
          value="atlas"
        />
        <NavbarSwitcher
          groups={environmentOptions}
          label="Ambiente: Produção"
          value="production"
        />
      </>
    ),
  },
})

/** For a public site: the links sit beside the brand. */
export const LinksBesideBrand = meta.story({
  args: { align: 'start', center: <NavbarLinks items={siteLinks} /> },
})

/** For a control tied to the actions at the end, such as an address or a filter. */
export const CenterTowardsEnd = meta.story({
  args: {
    align: 'end',
    center: <NavbarSearch groups={searchGroups} />,
  },
})

/** For a page people edit together, with the main action at the end. */
export const PeopleAndActionsAtEnd = meta.story({
  args: {
    end: (
      <>
        <NavbarPeople people={people} />
        <NavbarMenu>
          <MenuItem>Duplicar</MenuItem>
        </NavbarMenu>
        <Button size="sm">Compartilhar</Button>
      </>
    ),
  },
})

/** For an app that tells the user about events on any page. */
export const NotificationsAtEnd = meta.story({
  args: { end: <NavbarNotifications notifications={notifications} /> },
})

/** For a page with its own controls, apart from the actions of the app. */
export const SecondRow = meta.story({
  args: {
    row: (
      <>
        <Button size="sm" variant="outline">
          Últimos 30 dias
        </Button>
        <Button size="sm" variant="outline">
          Comparar
        </Button>
      </>
    ),
  },
})

/** On a phone the links leave the bar and open from the button at the end. */
export const LinksOnAPhone = meta.story({
  args: {
    align: 'start',
    center: <NavbarLinks items={siteLinks} />,
    end: <NavbarLinksMenu items={siteLinks} />,
  },
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
})

/** For a brand that takes the user back to the home page. */
export const BrandAsLink = meta.story({
  args: { start: <NavbarBrand href="#inicio" name="Orbit" /> },
})
