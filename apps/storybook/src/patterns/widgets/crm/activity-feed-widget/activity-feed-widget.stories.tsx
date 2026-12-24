import { ActivityFeedWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { activityFeedWidgetArgs } from './activity-feed-widget-fixtures.tsx'

const meta = preview.meta({
  args: activityFeedWidgetArgs,
  component: ActivityFeedWidget,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/CRM/ActivityFeedWidget',
})

export const Default = meta.story()
