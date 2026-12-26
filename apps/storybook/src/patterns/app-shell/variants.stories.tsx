import { AppShell } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  accountArgs,
  ComposedShell,
  type ComposedShellProps,
} from './app-shell-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: ComposedShellProps }>().meta({
  args: { ...accountArgs, onOpenChange: fn() },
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

/** For a sidebar flush with the edge of the screen. */
export const SidebarFlush = meta.story({ args: { sidebarVariant: 'sidebar' } })
