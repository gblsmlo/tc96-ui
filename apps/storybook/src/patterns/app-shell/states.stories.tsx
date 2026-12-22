import { AppShell } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ComposedShell,
  type ComposedShellProps,
  navigationOnPeople,
  settings,
} from './app-shell-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: ComposedShellProps }>().meta({
  args: { onOpenChange: fn() },
  component: AppShell,
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedShell {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/AppShell/States',
})

/** The icons stay reachable; each name shows in a tooltip. */
export const Collapsed = meta.story({ args: { defaultOpen: false } })

/** The branch of the current page starts open; the user can close it. */
export const ActiveSubItem = meta.story({
  args: { navigation: navigationOnPeople },
})

/** The sidebar holds the settings menu; the user returns through the back action. */
export const SettingsOpen = meta.story({ args: { settings } })
