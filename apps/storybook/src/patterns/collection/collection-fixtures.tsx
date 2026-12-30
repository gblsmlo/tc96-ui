import type { Decorator } from '@storybook/react-vite'
import type { CollectionDefinition, CollectionProps } from '@tc96/patterns'

export const collectionControls = {
  include: [
    'pending',
    'error',
    'filtered',
    'locale',
  ] satisfies (keyof CollectionProps<CollectionDefinition>)[],
}

export const CollectionCanvas: Decorator = (Story) => (
  <div className="mx-auto w-full max-w-[1440px]">
    <Story />
  </div>
)
