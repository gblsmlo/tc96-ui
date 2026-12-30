import type { Decorator } from '@storybook/react-vite'
import type { DateRangePropertyProps } from '@tc96/patterns'

export const dateRangeControls = {
  include: [
    'variant',
    'allowClear',
    'disabled',
    'readOnly',
    'numberOfMonths',
    'displayLabel',
    'ariaLabel',
    'locale',
  ] satisfies (keyof DateRangePropertyProps)[],
}

export const DateRangeCanvas: Decorator = (Story) => (
  <div className="flex min-h-136 items-start p-4">
    <Story />
  </div>
)
