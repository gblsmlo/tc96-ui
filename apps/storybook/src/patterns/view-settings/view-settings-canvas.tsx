import type { Decorator } from '@storybook/react-vite'
import { CollectionToolbar } from '@tc96/patterns'
import { collectionToolbarPtBr } from '../../vocabulary/pt-br/patterns/collection.ts'

export const ViewSettingsCanvas: Decorator = (Story) => (
  <div className="flex justify-center p-6">
    <CollectionToolbar {...collectionToolbarPtBr} right={<Story />} />
  </div>
)
