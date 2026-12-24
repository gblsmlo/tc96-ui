import type { ActivityFeedWidgetProps } from '@tc96/patterns'
import { activityClock, activityEntries } from '../activity-entries.ts'

export const activityFeedWidgetArgs = {
  ...activityClock,
  entries: activityEntries,
  title: 'Recent activity',
} satisfies ActivityFeedWidgetProps
