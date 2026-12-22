import { Grid } from '@tc96/primitives/grid'
import preview from '../../../.storybook/preview'
import { GridCanvas, gridArgs } from './grid-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Grid',
  component: Grid,
  tags: ['autodocs'],
  parameters: {
    controls: { include: ['columns', 'gap'] },
    docs: {
      description: {
        component:
          'Lays its children in equal columns with an even gap. Use it when items must line up in rows and columns. For a single row or column, use Stack.',
      },
    },
  },
  decorators: [GridCanvas],
  args: gridArgs,
  argTypes: { render: { control: false } },
})

export const Default = meta.story()
