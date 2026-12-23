import type { Decorator } from '@storybook/react-vite'
import { CollectionToolbar } from '@tc96/patterns'

export const ViewSwitcherCanvas: Decorator = (Story) => (
  <div className="mx-auto w-full max-w-6xl p-6">
    <CollectionToolbar center={<Story />} />
  </div>
)
