import type { Decorator } from '@storybook/react-vite'
import type { FlagPropertyProps } from '@tc96/patterns'

export const flagControls = {
  include: [
    'variant',
    'active',
    'showInactive',
    'label',
    'inactiveLabel',
    'ariaLabel',
  ] satisfies (keyof FlagPropertyProps)[],
}

export const FlagCanvas: Decorator = (Story) => (
  <div className="p-4">
    <Story />
  </div>
)
