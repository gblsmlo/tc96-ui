import { Stack } from '@tc96/primitives/stack'
import preview from '../../../.storybook/preview'
import {
  NarrowCanvas,
  manyItems,
  stackArgs,
  stackArgTypes,
  stackControls,
} from './stack-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Stack/Layouts',
  component: Stack,
  tags: ['!autodocs'],
  parameters: { controls: stackControls },
  args: stackArgs,
  argTypes: stackArgTypes,
})

/** For items that read from left to right. */
export const SideBySide = meta.story({ args: { direction: 'row' } })

/** When each item keeps its own width at the start of the column. */
export const AlignedToStart = meta.story({ args: { align: 'start' } })

/** When the items sit on the middle axis of the column. */
export const AlignedToCenter = meta.story({ args: { align: 'center' } })

/** When the items hug the end edge, as figures do. */
export const AlignedToEnd = meta.story({ args: { align: 'end' } })

/** When text of different sizes in a row has to share a baseline. */
export const AlignedOnBaseline = meta.story({
  args: { align: 'baseline', direction: 'row' },
})

/** When a row sits in the middle of its space. */
export const PackedInCenter = meta.story({
  args: { direction: 'row', justify: 'center' },
})

/** When a row sits at the end of its space, as form actions do. */
export const PackedAtEnd = meta.story({
  args: { direction: 'row', justify: 'end' },
})

/** When the first and last items pin to the two edges. */
export const SpreadToEdges = meta.story({
  args: { direction: 'row', justify: 'between' },
})

/** When a row has more items than fit on one line. */
export const WrappedOntoLines = meta.story({
  args: { children: manyItems, direction: 'row', wrap: true },
  decorators: [NarrowCanvas],
})
