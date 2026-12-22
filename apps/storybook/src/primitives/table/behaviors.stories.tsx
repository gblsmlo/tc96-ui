import { Table } from '@tc96/primitives/table'
import { expect, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  caption,
  columns,
  NarrowScrollRegion,
  ProjectsTable,
  projects,
  RowHeaderTable,
  TableCanvas,
} from './table-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Table/Behaviors',
  component: Table,
  tags: ['!autodocs'],
  decorators: [TableCanvas],
  render: (args) => <ProjectsTable {...args} />,
})

export const ListsItsDataUnderTheColumns = meta.story({
  play: async ({ canvas }) => {
    const table = within(canvas.getByRole('table', { name: caption }))
    await expect(
      table.getAllByRole('columnheader').map((header) => header.textContent),
    ).toEqual(columns)
    await expect(table.getAllByRole('cell')).toHaveLength(
      projects.length * columns.length,
    )
    await expect(table.getAllByRole('row')).toHaveLength(projects.length + 1)
  },
})

export const ShowsItsCaptionBelowTheRows = meta.story({
  play: async ({ canvas }) => {
    const lastRow = canvas.getAllByRole('row').at(-1)
    await expect(
      canvas.getByText(caption).getBoundingClientRect().top,
    ).toBeGreaterThanOrEqual(lastRow?.getBoundingClientRect().bottom ?? 0)
  },
})

export const PutsTheTotalAfterTheRows = meta.story({
  render: (args) => <ProjectsTable {...args} footer />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('row').at(-1)).toHaveTextContent(
      'Total$29,250',
    )
  },
})

export const ShrinksTheSelectionColumnToItsCheckbox = meta.story({
  render: (args) => <ProjectsTable {...args} selection />,
  play: async ({ canvas }) => {
    const cellWidth = canvas
      .getAllByRole('columnheader')[0]
      ?.getBoundingClientRect().width
    const checkbox = canvas
      .getByRole('checkbox', { name: 'Select all rows' })
      .getBoundingClientRect()
    await expect(cellWidth).toBeLessThanOrEqual(checkbox.width + 11)
  },
})

export const NamesEachRowByItsHeader = meta.story({
  render: () => <RowHeaderTable />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('rowheader', { name: 'Website' }),
    ).toBeVisible()
    await expect(canvas.queryAllByRole('columnheader')).toHaveLength(0)
  },
})

export const IsNamedByItsAriaLabel = meta.story({
  args: { 'aria-label': 'Projects' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('table', { name: 'Projects' })).toBeVisible()
  },
})

export const LetsTheContainerTakeKeyboardFocus = meta.story({
  render: (args) => <NarrowScrollRegion {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('region', { name: 'Projects' })).toHaveFocus()
  },
})

export const ScrollsSidewaysWithoutWrappingCells = meta.story({
  render: (args) => <NarrowScrollRegion {...args} />,
  play: async ({ canvas }) => {
    const region = canvas.getByRole('region', { name: 'Projects' })
    await expect(region.scrollWidth).toBeGreaterThan(region.clientWidth)
    await expect(region.getBoundingClientRect().width).toBe(
      canvas.getByRole('group', { name: 'Sidebar' }).getBoundingClientRect()
        .width,
    )
    const range = document.createRange()
    range.selectNodeContents(within(region).getByText('Help center'))
    await expect(range.getClientRects()).toHaveLength(1)
  },
})
