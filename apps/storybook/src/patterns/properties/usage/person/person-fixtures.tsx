import type { Decorator } from '@storybook/react-vite'
import type { PersonPropertyProps } from '@tc96/patterns'

export const personControls = {
  include: [
    'variant',
    'display',
    'avatarSize',
    'disabled',
    'readOnly',
    'placeholder',
    'ariaLabel',
  ] satisfies (keyof PersonPropertyProps)[],
}

export const PersonCanvas: Decorator = (Story) => (
  <div className="min-h-64 p-4">
    <Story />
  </div>
)
