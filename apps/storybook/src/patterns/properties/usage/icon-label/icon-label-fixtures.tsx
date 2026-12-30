import type { Decorator } from '@storybook/react-vite'
import type { IconLabelPropertyProps } from '@tc96/patterns'

export const iconLabelControls = {
  include: [
    'variant',
    'muted',
    'label',
    'ariaLabel',
  ] satisfies (keyof IconLabelPropertyProps)[],
}

export const IconLabelCanvas: Decorator = (Story) => (
  <div className="p-4">
    <Story />
  </div>
)
