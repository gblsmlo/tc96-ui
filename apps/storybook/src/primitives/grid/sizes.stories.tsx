import { Grid } from '@tc96/primitives/grid'
import preview from '../../../.storybook/preview'
import { GridCanvas, gridArgs } from './grid-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Grid/Sizes',
  component: Grid,
  tags: ['!autodocs'],
  decorators: [GridCanvas],
  args: gridArgs,
})

export const Gap0 = meta.story({ args: { columns: 3, gap: '0' } })

export const Gap1 = meta.story({ args: { columns: 3, gap: '1' } })

export const Gap3 = meta.story({ args: { columns: 3, gap: '3' } })

export const Gap4 = meta.story({ args: { columns: 3, gap: '4' } })

export const Gap6 = meta.story({ args: { columns: 3, gap: '6' } })

export const Gap8 = meta.story({ args: { columns: 3, gap: '8' } })
