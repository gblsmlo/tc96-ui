import { Grid } from '@tc96/primitives/grid'
import { expect, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  GridCanvas,
  GridColumnList,
  GridGapList,
  columnCounts,
  gaps,
  gridArgs,
  listCells,
} from './grid-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Grid/Behaviors',
  component: Grid,
  tags: ['!autodocs'],
  decorators: [GridCanvas],
  args: gridArgs,
})

export const PlacesAsManyItemsPerRowAsItsColumns = meta.story({
  render: (args) => <GridColumnList {...args} />,
  play: async ({ canvas }) => {
    const itemsInFirstRow = columnCounts.map((columns) => {
      const grid = canvas.getByRole('group', { name: `Columns: ${columns}` })
      const tops = within(grid)
        .getAllByText(/^\d+$/)
        .map((cell) => cell.getBoundingClientRect().top)
      return tops.filter((top) => top === tops[0]).length
    })
    await expect(itemsInFirstRow).toEqual([...columnCounts])
  },
})

export const SpreadsItemsFurtherApartWithEachGap = meta.story({
  render: (args) => <GridGapList {...args} />,
  play: async ({ canvas }) => {
    const spaces = gaps.map((gap) => {
      const grid = within(canvas.getByRole('group', { name: `Gap: ${gap}` }))
      return (
        grid.getByText('2').getBoundingClientRect().left -
        grid.getByText('1').getBoundingClientRect().right
      )
    })
    await expect(spaces).toEqual([...new Set(spaces)].sort((a, b) => a - b))
  },
})

export const RendersAsTheElementYouPass = meta.story({
  args: {
    children: listCells,
    columns: 3,
    render: <ul aria-label="Cells" />,
  },
  play: async ({ canvas }) => {
    const list = canvas.getByRole('list', { name: 'Cells' })
    const [first, second] = within(list).getAllByRole('listitem')
    await expect(second?.getBoundingClientRect().top).toBe(
      first?.getBoundingClientRect().top,
    )
  },
})
