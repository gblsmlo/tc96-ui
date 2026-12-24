import { VideoCameraIcon } from '@phosphor-icons/react'
import type { UpcomingEventWidgetProps } from '@tc96/patterns'

export const upcomingEventWidgetArgs = {
  end: new Date('2026-10-02T15:00:00Z'),
  eyebrow: 'In 30 minutes',
  joinHref: 'https://meet.example.com/product-team',
  joinText: 'meet.example.com/product-team',
  provider: <VideoCameraIcon aria-hidden="true" />,
  start: new Date('2026-10-02T13:30:00Z'),
  timeZone: 'UTC',
  title: 'Meeting with the product team',
} satisfies UpcomingEventWidgetProps
