import type { Decorator } from '@storybook/react-vite'
import type { WidgetProps } from '@tc96/patterns'

export const widgetControls = {
  include: [
    'description',
    'empty',
    'density',
    'variant',
    'tone',
    'pending',
    'error',
  ] satisfies (keyof WidgetProps)[],
}

export const WidgetCanvas: Decorator = (Story) => (
  <div className="p-6">
    <div className="mx-auto w-80">
      <Story />
    </div>
  </div>
)
