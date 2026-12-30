import type { Decorator } from '@storybook/react-vite'
import type { TagsPropertyProps } from '@tc96/patterns'

export const tagsControls = {
  include: [
    'variant',
    'display',
    'disabled',
    'readOnly',
    'isLoading',
    'placeholder',
    'ariaLabel',
  ] satisfies (keyof TagsPropertyProps)[],
}

export const TagsCanvas: Decorator = (Story) => (
  <div className="min-h-72 max-w-sm p-4">
    <Story />
  </div>
)
