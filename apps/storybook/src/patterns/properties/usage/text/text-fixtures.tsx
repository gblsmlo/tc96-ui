import type { Decorator } from '@storybook/react-vite'
import type { TextPropertyProps } from '@tc96/patterns'

export const textControls = {
  include: [
    'value',
    'variant',
    'copyable',
    'trailingVisibility',
    'ariaLabel',
  ] satisfies (keyof TextPropertyProps)[],
}

export const TextCanvas: Decorator = (Story) => (
  <div className="max-w-md p-4">
    <Story />
  </div>
)
