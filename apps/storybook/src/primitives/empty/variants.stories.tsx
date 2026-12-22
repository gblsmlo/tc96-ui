import { Empty } from '@tc96/primitives/empty'
import preview from '../../../.storybook/preview'
import { EmptyCanvas, EmptyParts, emptyArgs } from './empty-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Empty/Variants',
  component: Empty,
  tags: ['!autodocs'],
  decorators: [EmptyCanvas],
  args: emptyArgs,
})

/** When the picture is a single icon that needs a tile to carry the space. */
export const Icon = meta.story({
  args: { children: <EmptyParts mediaVariant="icon" /> },
})
