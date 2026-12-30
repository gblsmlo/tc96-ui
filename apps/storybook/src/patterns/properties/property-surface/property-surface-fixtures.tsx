import type { Decorator } from '@storybook/react-vite'
import type { PropertySurfaceProps } from '@tc96/patterns'

export const propertySurfaceControls = {
  include: [
    'children',
    'variant',
    'muted',
  ] satisfies (keyof PropertySurfaceProps)[],
}

export const PropertySurfaceCanvas: Decorator = (Story) => (
  <div className="flex items-start p-4">
    <Story />
  </div>
)
