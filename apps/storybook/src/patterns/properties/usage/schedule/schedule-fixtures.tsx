import type { Decorator } from '@storybook/react-vite'
import type { SchedulePropertyProps } from '@tc96/patterns'

export const scheduleControls = {
  include: [
    'variant',
    'readOnly',
    'dateOnly',
    'footerLayout',
    'timeControl',
    'displayLabel',
    'ariaLabel',
    'locale',
  ] satisfies (keyof SchedulePropertyProps)[],
}

export const ScheduleCanvas: Decorator = (Story) => (
  <div className="flex min-h-176 items-start p-4">
    <Story />
  </div>
)
