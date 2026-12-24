import { WorldClockWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { worldClockWidgetArgs } from './world-clock-widget-fixtures.tsx'

const meta = preview.meta({
  args: worldClockWidgetArgs,
  component: WorldClockWidget,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Productivity/WorldClockWidget',
})

export const Default = meta.story()
