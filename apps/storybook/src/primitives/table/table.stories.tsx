import type { Meta, StoryObj } from '@storybook/react-vite'
import { CardFrame } from '@tc96/primitives/card'
import { Checkbox } from '@tc96/primitives/checkbox'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  type TableProps,
  TableRow,
} from '@tc96/primitives/table'
import { expect, within } from 'storybook/test'

const caption = 'Projects this quarter.'

const projects = [
  { budget: '$12,400', name: 'Website', status: 'Active', team: 'Design' },
  { budget: '$8,750', name: 'Mobile app', status: 'Paused', team: 'Product' },
  { budget: '$5,200', name: 'Billing API', status: 'Active', team: 'Platform' },
  { budget: '$2,900', name: 'Help center', status: 'Done', team: 'Support' },
]

const columns = ['Project', 'Status', 'Team', 'Budget']

const total = '$29,250'

const selectedIndex = 1

interface ProjectsTableOptions {
  empty?: boolean
  footer?: boolean
  selectedRow?: boolean
  selection?: boolean
}

const projectsTable = (
  props: TableProps,
  {
    empty = false,
    footer = false,
    selectedRow = false,
    selection = false,
  }: ProjectsTableOptions = {},
) => {
  const columnCount = columns.length + (selection ? 1 : 0)
  return (
    <Table key={String(selectedRow)} {...props}>
      <TableCaption>{caption}</TableCaption>
      <TableHeader>
        <TableRow>
          {selection ? (
            <TableHead>
              <Checkbox
                aria-label="Select all rows"
                indeterminate={selectedRow}
              />
            </TableHead>
          ) : null}
          <TableHead>Project</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Team</TableHead>
          <TableHead className="text-right">Budget</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {empty ? (
          <TableRow>
            <TableCell className="h-24 text-center" colSpan={columnCount}>
              No results.
            </TableCell>
          </TableRow>
        ) : (
          projects.map((project, index) => {
            const selected = selectedRow && index === selectedIndex
            return (
              <TableRow
                data-state={selected ? 'selected' : undefined}
                key={project.name}
              >
                {selection ? (
                  <TableCell>
                    <Checkbox
                      aria-label={`Select ${project.name}`}
                      defaultChecked={selected}
                    />
                  </TableCell>
                ) : null}
                <TableCell>{project.name}</TableCell>
                <TableCell>{project.status}</TableCell>
                <TableCell>{project.team}</TableCell>
                <TableCell className="text-right">{project.budget}</TableCell>
              </TableRow>
            )
          })
        )}
      </TableBody>
      {footer ? (
        <TableFooter>
          <TableRow>
            <TableCell colSpan={columnCount - 1}>Total</TableCell>
            <TableCell className="text-right">{total}</TableCell>
          </TableRow>
        </TableFooter>
      ) : null}
    </Table>
  )
}

const meta = {
  args: { variant: 'default' },
  component: Table,
  decorators: [
    (Story) => (
      <div className="w-xl max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  render: (args) => projectsTable(args),
  subcomponents: {
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
  },
  title: 'Primitives/Table',
} satisfies Meta<typeof Table>

export default meta

type Story = StoryObj<typeof meta>

const backgroundOf = (element: Element) =>
  getComputedStyle(element).backgroundColor

const partElements = [
  ['table-caption', 'CAPTION'],
  ['table-header', 'THEAD'],
  ['table-body', 'TBODY'],
  ['table-footer', 'TFOOT'],
  ['table-row', 'TR'],
  ['table-head', 'TH'],
  ['table-cell', 'TD'],
] as const

export const Default: Story = {
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('It is a native table', async () => {
      const table = canvas.getByRole('table', { name: caption })
      await expect(table.tagName).toBe('TABLE')
      const headers = within(table).getAllByRole('columnheader')
      await expect(headers.map((header) => header.textContent)).toEqual(columns)
      await expect(within(table).getAllByRole('row')).toHaveLength(
        projects.length + 1,
      )
      await expect(within(table).getAllByRole('cell')).toHaveLength(
        projects.length * columns.length,
      )
    })

    await step('The caption sits below the rows', async () => {
      const lastRow = canvas.getAllByRole('row').at(-1) as HTMLElement
      await expect(
        canvas.getByText(caption).getBoundingClientRect().top,
      ).toBeGreaterThanOrEqual(lastRow.getBoundingClientRect().bottom)
    })
  },
}

export const WithFooter: Story = {
  render: (args) => projectsTable(args, { footer: true }),
  play: async ({ canvasElement }) => {
    const table = within(canvasElement).getByRole('table')
    await expect(table.tagName).toBe('TABLE')
    await expect(table).toHaveAttribute('data-slot', 'table')
    const container = table.parentElement as HTMLElement
    await expect(container.tagName).toBe('DIV')
    await expect(container).toHaveAttribute('data-slot', 'table-container')
    await expect(container).toHaveAttribute('data-variant', 'default')
    for (const [slot, tagName] of partElements) {
      const parts = table.querySelectorAll(`[data-slot="${slot}"]`)
      await expect(parts.length).toBeGreaterThan(0)
      for (const part of parts) await expect(part.tagName).toBe(tagName)
    }
  },
}

export const WithSelection: Story = {
  render: (args) => projectsTable(args, { selection: true }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const name of ['Select all rows', 'Select Website']) {
      const checkbox = canvas.getByRole('checkbox', { name })
      const cell = checkbox.closest('th, td') as HTMLElement
      const checkboxBox = checkbox.getBoundingClientRect()
      const cellBox = cell.getBoundingClientRect()
      await expect(cellBox.width).toBeLessThanOrEqual(checkboxBox.width + 11)
      await expect(
        Math.abs(cellBox.right - checkboxBox.right),
      ).toBeLessThanOrEqual(1)
    }
  },
}

export const SelectedRow: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {projectsTable(
        { variant: 'default' },
        { selectedRow: true, selection: true },
      )}
      {projectsTable({ variant: 'card' }, { selectedRow: true })}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const tables = within(canvasElement).getAllByRole('table')
    const defaultRows = within(tables[0] as HTMLElement).getAllByRole('row')
    const selected = defaultRows[2] as HTMLElement
    const plain = defaultRows[1] as HTMLElement
    await expect(backgroundOf(selected)).not.toBe(backgroundOf(plain))
    const cardCells = within(tables[1] as HTMLElement).getAllByRole('cell')
    const selectedCell = cardCells[columns.length] as HTMLElement
    const plainCell = cardCells[0] as HTMLElement
    await expect(backgroundOf(selectedCell)).not.toBe(backgroundOf(plainCell))
  },
}

export const EmptyBody: Story = {
  render: (args) => projectsTable(args, { empty: true }),
}

export const RowHeaders: Story = {
  render: () => (
    <Table>
      <TableCaption>{caption}</TableCaption>
      <TableBody>
        {projects.map((project) => (
          <TableRow key={project.name}>
            <TableHead scope="row">{project.name}</TableHead>
            <TableCell>{project.status}</TableCell>
            <TableCell className="text-right">{project.budget}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
  play: async ({ canvasElement }) => {
    const table = within(canvasElement).getByRole('table')
    const rowHeaders = within(table).getAllByRole('rowheader')
    await expect(rowHeaders).toHaveLength(projects.length)
    const website = within(table).getByRole('rowheader', { name: 'Website' })
    await expect(website).toHaveAttribute('data-slot', 'table-head')
    await expect(within(table).queryAllByRole('columnheader')).toHaveLength(0)
  },
}

export const InCardFrame: Story = {
  args: { variant: 'card' },
  render: (args) => <CardFrame>{projectsTable(args)}</CardFrame>,
  play: async ({ canvasElement }) => {
    const table = within(canvasElement).getByRole('table')
    await expect(table.parentElement).toHaveAttribute('data-variant', 'card')
    await expect(getComputedStyle(table).borderCollapse).toBe('separate')
    const cells = within(table).getAllByRole('cell')
    const first = cells[0] as HTMLElement
    const last = cells.at(-1) as HTMLElement
    await expect(getComputedStyle(first).borderTopLeftRadius).not.toBe('0px')
    await expect(getComputedStyle(last).borderBottomRightRadius).not.toBe('0px')
  },
}

export const ScrollRegion: Story = {
  args: {
    render: (
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a container that scrolls must be reachable by keyboard (axe scrollable-region-focusable)
      <section aria-label="Projects" tabIndex={0} />
    ),
  },
  decorators: [
    (Story) => (
      <div className="w-56">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement, step }) => {
    const region = within(canvasElement).getByRole('region', {
      name: 'Projects',
    })

    await step('The render prop sets the container', async () => {
      await expect(region.tagName).toBe('SECTION')
      await expect(region).toHaveAttribute('data-slot', 'table-container')
      await expect(region).toHaveAttribute('data-variant', 'default')
      await expect(region).toHaveAttribute('tabindex', '0')
      await expect(region.firstElementChild).toBe(
        within(region).getByRole('table'),
      )
    })

    await step('The table scrolls inside the container', async () => {
      const frame = region.parentElement as HTMLElement
      await expect(region.scrollWidth).toBeGreaterThan(region.clientWidth)
      await expect(region.getBoundingClientRect().width).toBe(
        frame.getBoundingClientRect().width,
      )
      const cell = within(region).getByText('Help center')
      const range = document.createRange()
      range.selectNodeContents(cell)
      await expect(range.getClientRects()).toHaveLength(1)
    })
  },
}

export const PropsReachTable: Story = {
  render: () => (
    <Table aria-label="Projects" className="table-fixed">
      <TableHeader>
        <TableRow>
          <TableHead>Project</TableHead>
          <TableHead>Team</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Website</TableCell>
          <TableCell>Design</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const table = within(canvasElement).getByRole('table', {
      name: 'Projects',
    })
    await expect(table).toHaveClass('table-fixed')
    const container = table.parentElement
    await expect(container).not.toHaveClass('table-fixed')
    await expect(container).not.toHaveAttribute('aria-label')
  },
}
