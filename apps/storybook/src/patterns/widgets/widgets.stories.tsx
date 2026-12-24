import { WidgetShell } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { WidgetCanvas, widgetShellArgs } from './widgets-fixtures.tsx'

const meta = preview.meta({
  args: widgetShellArgs,
  component: WidgetShell,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets',
})

export const Default = meta.story()
