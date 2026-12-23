import type { Decorator } from '@storybook/react-vite'
import { CollectionToolbar } from '@tc96/patterns'
import { collectionToolbarPtBr } from '../../vocabulary/pt-br/patterns/collection.ts'

export const ViewSwitcherCanvas: Decorator = (Story) => (
  <div className="mx-auto w-full max-w-6xl p-6">
    <CollectionToolbar {...collectionToolbarPtBr} center={<Story />} />
  </div>
)
