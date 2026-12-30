import type { Decorator } from '@storybook/react-vite'
import type { ListProps } from '@tc96/patterns'

export const listControls = {
  include: [
    'title',
    'description',
    'iconColor',
    'variant',
  ] satisfies (keyof ListProps)[],
}

export const ListCanvas: Decorator = (Story) => (
  <div className="w-96 max-w-full">
    <Story />
  </div>
)
