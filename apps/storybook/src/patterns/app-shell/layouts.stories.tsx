import { AppShell } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ComposedShell,
  type ComposedShellProps,
  helpNavigation,
  RailShell,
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

/** On a phone the sidebar leaves the page and opens from the header. */
export const SidebarOffCanvas = meta.story({
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
})
