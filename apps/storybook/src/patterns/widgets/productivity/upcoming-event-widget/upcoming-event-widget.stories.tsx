import { UpcomingEventWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { upcomingEventWidgetArgs } from './upcoming-event-widget-fixtures.tsx'

const meta = preview.meta({
  args: upcomingEventWidgetArgs,
  component: UpcomingEventWidget,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Productivity/UpcomingEventWidget',
})

export const Default = meta.story()
