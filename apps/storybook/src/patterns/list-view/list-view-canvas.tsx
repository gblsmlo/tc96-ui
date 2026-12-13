import type { Decorator } from '@storybook/react-vite'

export const ListCanvas: Decorator = (Story) => (
  <div className="w-5xl max-w-full min-w-0 p-4">
    <Story />
  </div>
)
