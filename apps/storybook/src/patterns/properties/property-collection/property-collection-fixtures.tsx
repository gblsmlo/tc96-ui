import type { Decorator } from '@storybook/react-vite'
import type { PropertyCollectionProps } from '@tc96/patterns'

export const propertyCollectionControls = {
  include: [
    'loading',
    'error',
    'readOnly',
    'ariaLabel',
  ] satisfies (keyof PropertyCollectionProps)[],
}

export const PropertyCollectionCanvas: Decorator = (Story) => (
  <div className="flex min-h-96 items-start p-4">
    <Story />
  </div>
)
