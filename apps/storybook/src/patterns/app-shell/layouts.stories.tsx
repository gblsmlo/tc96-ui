import { AppShell } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ComposedShell,
  type ComposedShellProps,
  helpNavigation,
  notifications,
  projects,
  RailShell,
  usage,
  workspaces,
} from './app-shell-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: ComposedShellProps }>().meta({
  args: { onOpenChange: fn() },
  component: AppShell,
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedShell {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/AppShell/Layouts',
})

/** For a second menu, such as help, at the bottom of the sidebar. */
export const NavigationAtBothEnds = meta.story({
  args: { align: 'between', secondaryNavigation: helpNavigation },
})

/** For a short menu that sits halfway down the screen. */
export const NavigationInCenter = meta.story({ args: { align: 'center' } })

/** For a menu close to the account menu. */
export const NavigationAtBottom = meta.story({ args: { align: 'bottom' } })

/** For an app with areas, each with its own navigation. */
export const RailBesidePanel = meta.story({
  render: ({ defaultOpen, onOpenChange }) => (
    <RailShell defaultOpen={defaultOpen} onOpenChange={onOpenChange} />
  ),
})

/** For a sidebar that gives its whole header to the workspace. */
export const SearchInHeader = meta.story({
  args: { searchPlacement: 'header' },
})

/** For an app that tells the user about events on any page. */
export const NotificationsInHeader = meta.story({ args: { notifications } })

/** For quick access to the projects in progress. */
export const ProjectsUnderNavigation = meta.story({ args: { projects } })

/** For a plan with a limit the user should follow. */
export const UsageAboveUserMenu = meta.story({ args: { usage } })

/** For a status or actions that stay visible while the page scrolls. */
export const FooterUnderBody = meta.story({
  args: { footer: <span className="text-sm">Salvo há 2 minutos</span> },
})

/** For a page that runs edge to edge, such as a map or an editor. */
export const BodyWithoutPadding = meta.story({ args: { padded: false } })

/** For a top level page, which has no path to show. */
export const WithoutBreadcrumb = meta.story({ args: { breadcrumbs: [] } })

/** For a person with one workspace: the name stays and the menu goes. */
export const WithoutWorkspaceMenu = meta.story({
  args: { workspaces: workspaces.slice(0, 1) },
})

/** On a phone the sidebar leaves the page and opens from the header. */
export const SidebarOffCanvas = meta.story({
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
})
