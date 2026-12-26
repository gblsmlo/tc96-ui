import type { Decorator } from '@storybook/react-vite'

export const WidgetCanvas: Decorator = (Story) => (
  <div className="p-6">
    <div className="mx-auto w-80">
      <Story />
    </div>
  </div>
)
