import type { Decorator } from '@storybook/react-vite'
import type { SelectPropertyProps } from '@tc96/patterns'

export const selectControls = {
  include: [
    'variant',
    'allowEmpty',
    'disabled',
    'readOnly',
    'placeholder',
    'ariaLabel',
  ] satisfies (keyof SelectPropertyProps)[],
}

export const SelectCanvas: Decorator = (Story) => (
  <div className="min-h-72 p-4">
    <Story />
  </div>
)
