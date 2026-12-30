import type { Decorator } from '@storybook/react-vite'
import type { CollectionToolbarProps } from '@tc96/patterns'

export const collectionToolbarControls = {
  include: ['mode'] satisfies (keyof CollectionToolbarProps)[],
}

export const CollectionToolbarCanvas: Decorator = (Story) => (
  <div className="mx-auto w-full max-w-6xl p-6">
    <Story />
  </div>
)
