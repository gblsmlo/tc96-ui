import { Grid, type GridProps } from '@tc96/primitives/grid'
import type { ComponentType } from 'react'

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const

const Cell = ({ number }: { number: number }) => (
  <div className="rounded-md border border-border bg-card px-1 py-2 text-center text-card-foreground text-xs">
    {number}
  </div>
)

const Cells = () =>
  numbers.map((number) => <Cell key={number} number={number} />)

export const gridArgs = { children: <Cells /> }

export const listCells = numbers.slice(0, 6).map((number) => (
  <li key={number}>
    <Cell number={number} />
  </li>
))

export const GridCanvas = (Story: ComponentType) => (
  <div className="w-2xl max-w-full">
    <Story />
  </div>
)

export const columnCounts = [
  1, 2, 3, 4, 6, 12,
] as const satisfies ReadonlyArray<NonNullable<GridProps['columns']>>

export const GridColumnList = (props: GridProps) => (
  <div className="grid gap-4">
    {columnCounts.map((columns) => (
      <Grid
        {...props}
        aria-label={`Columns: ${columns}`}
        columns={columns === 1 ? undefined : columns}
        key={columns}
        role="group"
      />
    ))}
  </div>
)

export const gaps = [
  '0',
  '1',
  '2',
  '3',
  '4',
  '6',
  '8',
] as const satisfies ReadonlyArray<NonNullable<GridProps['gap']>>

export const GridGapList = (props: GridProps) => (
  <div className="grid gap-4">
    {gaps.map((gap) => (
      <Grid
        {...props}
        aria-label={`Gap: ${gap}`}
        columns={3}
        gap={gap === '2' ? undefined : gap}
        key={gap}
        role="group"
      />
    ))}
  </div>
)
