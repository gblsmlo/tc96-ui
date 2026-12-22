import { Grid } from '@tc96/primitives/grid'
import preview from '../../../.storybook/preview'
import { GridCanvas, gridArgs } from './grid-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Grid/Layouts',
  component: Grid,
  tags: ['!autodocs'],
  decorators: [GridCanvas],
  args: gridArgs,
})

/** For pairs of items, such as a label and its value side by side. */
export const TwoColumns = meta.story({ args: { columns: 2 } })

/** For a few cards of the same weight. */
export const ThreeColumns = meta.story({ args: { columns: 3 } })

/** For compact cards or figures. */
export const FourColumns = meta.story({ args: { columns: 4 } })

/** For small tiles, such as thumbnails. */
export const SixColumns = meta.story({ args: { columns: 6 } })

/** For very small items, such as swatches or a month strip. */
export const TwelveColumns = meta.story({ args: { columns: 12 } })
