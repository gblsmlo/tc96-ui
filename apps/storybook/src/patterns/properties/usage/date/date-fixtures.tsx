import type { Decorator } from '@storybook/react-vite'
import type { DatePropertyProps } from '@tc96/patterns'

export const dateControls = {
  include: [
    'variant',
    'allowClear',
    'disabled',
    'readOnly',
    'isOverdue',
    'tooltip',
    'displayLabel',
    'ariaLabel',
    'locale',
    'timeZone',
  ] satisfies (keyof DatePropertyProps)[],
}

export const DateCanvas: Decorator = (Story) => (
  <div className="flex min-h-96 items-start p-4">
    <Story />
  </div>
)
