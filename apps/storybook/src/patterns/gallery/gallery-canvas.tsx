import type { Decorator } from '@storybook/react-vite'

export const GalleryCanvas: Decorator = (Story) => (
  <div className="w-full max-w-5xl min-w-0 p-4">
    <Story />
  </div>
)

export const FixedGalleryCanvas: Decorator = (Story) => (
  <div className="h-160 w-full max-w-5xl min-w-0 overflow-auto p-4">
    <Story />
  </div>
)
