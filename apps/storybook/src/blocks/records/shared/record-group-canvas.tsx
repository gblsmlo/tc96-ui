import type { Decorator } from '@storybook/react-vite'

export const inRecordGroupCanvas: Decorator = (Story) => (
  <div className="mx-auto w-full max-w-120">
    <Story />
  </div>
)
