import type { Decorator } from '@storybook/react-vite'
import type { PeoplePropertyProps } from '@tc96/patterns'

export const peopleControls = {
  include: [
    'variant',
    'display',
    'disabled',
    'readOnly',
    'isLoading',
    'placeholder',
    'ariaLabel',
  ] satisfies (keyof PeoplePropertyProps)[],
}

export const PeopleCanvas: Decorator = (Story) => (
  <div className="min-h-72 max-w-sm p-4">
    <Story />
  </div>
)
