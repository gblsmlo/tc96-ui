import { AppShell } from '@tc96/patterns'
import { fn } from 'storybook/test'
import { ComposedShell, type ComposedShellProps } from './app-shell-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: ComposedShellProps }>().meta({
  args: { onOpenChange: fn() },
  component: AppShell,
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedShell {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/AppShell/Variants',
})

/** For a sidebar that reads as a card raised over the page. */
export const SidebarFloating = meta.story({
  args: { sidebarVariant: 'floating' },
})

/** For a page that reads as a card raised over the sidebar. */
export const SidebarInset = meta.story({ args: { sidebarVariant: 'inset' } })
