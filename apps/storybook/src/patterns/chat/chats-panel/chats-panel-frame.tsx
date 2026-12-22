import type { Decorator } from '@storybook/react-vite'

export const ItemCanvas: Decorator = (Story) => (
  <ul className="w-96">
    <Story />
  </ul>
)

export const SkeletonCanvas: Decorator = (Story) => (
  <div className="w-96">
    <Story />
  </div>
)
