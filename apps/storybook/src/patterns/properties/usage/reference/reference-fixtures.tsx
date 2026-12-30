import type { Decorator } from '@storybook/react-vite'
import type { ReferencePropertyProps } from '@tc96/patterns'

export const referenceControls = {
  include: [
    'label',
    'kind',
    'variant',
    'ariaLabel',
  ] satisfies (keyof ReferencePropertyProps)[],
}

export const ReferenceCanvas: Decorator = (Story) => (
  <div className="flex items-start p-4">
    <Story />
  </div>
)
