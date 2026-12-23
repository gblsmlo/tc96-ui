import type { Decorator } from '@storybook/react-vite'

export const CollectionToolbarCanvas: Decorator = (Story) => (
  <div className="mx-auto w-full max-w-6xl p-6">
    <Story />
  </div>
)
