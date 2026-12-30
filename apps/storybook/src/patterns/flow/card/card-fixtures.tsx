import type { Decorator } from '@storybook/react-vite'
import type { FlowCardProps } from '@tc96/patterns'

export const flowCardControls = {
  include: ['selected'] satisfies (keyof FlowCardProps)[],
}

export const CardFrame: Decorator = (Story) => (
  <div className="w-72">
    <Story />
  </div>
)
