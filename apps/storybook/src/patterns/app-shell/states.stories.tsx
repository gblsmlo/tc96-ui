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
  title: 'Patterns/AppShell/States',
})

/** The icons stay reachable; each name shows in a tooltip. */
export const Closed = meta.story({ args: { defaultOpen: false } })
