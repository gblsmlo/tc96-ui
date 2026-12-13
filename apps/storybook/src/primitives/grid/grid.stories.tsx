import type { Meta, StoryObj } from '@storybook/react-vite'
import { Grid } from '@tc96/primitives/grid'
import type { ReactNode } from 'react'
import { expect, within } from 'storybook/test'

const columnCounts = [1, 2, 3, 4, 6, 12] as const
const gaps = ['0', '1', '2', '3', '4', '6', '8'] as const

const gapPixels = (gap: (typeof gaps)[number]) => `${Number(gap) * 4}px`

const trackCount = (element: HTMLElement) =>
  getComputedStyle(element).gridTemplateColumns.split(' ').length

function Placeholder({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-md border border-border bg-card px-1 py-2 text-center text-card-foreground text-xs">
      {children}
    </div>
  )
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const

const cells = (count: number) =>
  numbers
    .slice(0, count)
    .map((number) => <Placeholder key={number}>{number}</Placeholder>)

const meta = {
  title: 'Primitives/Grid',
  component: Grid,
  args: { children: cells(12) },
  argTypes: {
    columns: { control: 'select', options: columnCounts },
    gap: { control: 'select', options: gaps },
    render: { control: false },
  },
  parameters: {
    controls: { include: ['columns', 'gap'] },
    docs: {
      description: {
        component:
          'Lays its children in equal columns with an even gap. Use it when items must line up in rows and columns. For a single row or column, use Stack.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-2xl max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Grid>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  args: { 'aria-label': 'Cells', role: 'group' },
  play: async ({ canvas }) => {
    const grid = canvas.getByRole('group', { name: 'Cells' })

    await expect(getComputedStyle(grid).display).toBe('grid')
    await expect(trackCount(grid)).toBe(1)
    await expect(getComputedStyle(grid).gap).toBe('8px')
  },
}

export const Columns: Story = {
  render: (args) => (
    <div className="grid gap-4">
      {columnCounts.map((columns) => (
        <div className="grid gap-2" key={columns}>
          <p className="text-sm">{columns}</p>
          <Grid
            {...args}
            aria-label={`${columns} columns`}
            columns={columns}
            role="group"
          >
            {cells(6)}
          </Grid>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const columns of columnCounts) {
      const grid = canvas.getByRole('group', { name: `${columns} columns` })

      await expect(trackCount(grid)).toBe(columns)
    }
  },
}

export const Gaps: Story = {
  render: (args) => (
    <div className="grid gap-4">
      {gaps.map((gap) => (
        <div className="grid gap-2" key={gap}>
          <p className="text-sm">{gap}</p>
          <Grid
            {...args}
            aria-label={`gap ${gap}`}
            columns={3}
            gap={gap}
            role="group"
          >
            {cells(6)}
          </Grid>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const gap of gaps) {
      const grid = canvas.getByRole('group', { name: `gap ${gap}` })

      await expect(getComputedStyle(grid).gap).toBe(gapPixels(gap))
    }
  },
}

export const AsList: Story = {
  args: {
    columns: 3,
    render: <ul aria-label="Cells" />,
    children: [1, 2, 3, 4, 5, 6].map((number) => (
      <li key={number}>
        <Placeholder>{number}</Placeholder>
      </li>
    )),
  },
  play: async ({ canvas }) => {
    const list = canvas.getByRole('list', { name: 'Cells' })

    await expect(list.tagName).toBe('UL')
    await expect(getComputedStyle(list).display).toBe('grid')
    await expect(within(list).getAllByRole('listitem')).toHaveLength(6)
  },
}
