import { Stack } from '@tc96/primitives/stack'
import { expect, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  NarrowCanvas,
  StackAlignList,
  StackGapList,
  StackJustifyList,
  aligns,
  gaps,
  listItems,
  manyItems,
  stackArgs,
} from './stack-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Stack/Behaviors',
  component: Stack,
  tags: ['!autodocs'],
  args: stackArgs,
})

export const StacksItemsDownwards = meta.story({
  play: async ({ canvas }) => {
    const first = canvas.getByText('Plan').getBoundingClientRect()
    const second = canvas.getByText('Build').getBoundingClientRect()
    await expect(second.left).toBe(first.left)
    await expect(second.top).toBeGreaterThanOrEqual(first.bottom)
  },
})

export const PlacesItemsSideBySideInARow = meta.story({
  args: { direction: 'row' },
  play: async ({ canvas }) => {
    const first = canvas.getByText('Plan').getBoundingClientRect()
    const second = canvas.getByText('Build').getBoundingClientRect()
    await expect(second.top).toBe(first.top)
    await expect(second.left).toBeGreaterThanOrEqual(first.right)
  },
})

export const SpreadsItemsFurtherApartWithEachGap = meta.story({
  render: (args) => <StackGapList {...args} />,
  play: async ({ canvas }) => {
    const spaces = gaps.map((gap) => {
      const row = within(canvas.getByRole('group', { name: `Gap: ${gap}` }))
      return (
        row.getByText('Build').getBoundingClientRect().left -
        row.getByText('Plan').getBoundingClientRect().right
      )
    })
    await expect(spaces).toEqual([...new Set(spaces)].sort((a, b) => a - b))
  },
})

export const AlignsItemsAcrossTheRow = meta.story({
  render: (args) => <StackAlignList {...args} />,
  play: async ({ canvas }) => {
    const [start, center, end, stretch, baseline] = aligns.map((align) => {
      const row = canvas.getByRole('group', { name: `Align: ${align}` })
      const box = row.getBoundingClientRect()
      const item = within(row).getByText('Plan').getBoundingClientRect()
      const tallItem = within(row).getByText('Build').getBoundingClientRect()
      return {
        above: item.top - box.top,
        below: box.bottom - item.bottom,
        belowTallTop: item.top - tallItem.top,
      }
    })
    await expect(start?.above).toBe(0)
    await expect(center?.above).toBeCloseTo(center?.below ?? 0, 0)
    await expect(end?.below).toBe(0)
    await expect(stretch).toMatchObject({ above: 0, below: 0 })
    await expect(baseline?.belowTallTop).toBeGreaterThan(0)
  },
})

export const DistributesItemsAlongTheRow = meta.story({
  render: (args) => <StackJustifyList {...args} />,
  play: async ({ canvas }) => {
    const [start, center, end, between] = [
      'start',
      'center',
      'end',
      'between',
    ].map((justify) => {
      const row = canvas.getByRole('group', { name: `Justify: ${justify}` })
      const box = row.getBoundingClientRect()
      const first = within(row).getByText('Plan').getBoundingClientRect()
      const last = within(row).getByText('Release').getBoundingClientRect()
      return { before: first.left - box.left, after: box.right - last.right }
    })
    await expect(start?.before).toBe(0)
    await expect(center?.before).toBeCloseTo(center?.after ?? 0, 0)
    await expect(end?.after).toBe(0)
    await expect(between).toEqual({ before: 0, after: 0 })
  },
})

export const KeepsItemsOnOneLine = meta.story({
  args: { children: manyItems, direction: 'row' },
  decorators: [NarrowCanvas],
  play: async ({ canvas }) => {
    const first = canvas.getByText('Plan').getBoundingClientRect()
    const last = canvas.getByText('Release').getBoundingClientRect()
    await expect(last.top).toBe(first.top)
  },
})

export const WrapsItemsThatDoNotFit = meta.story({
  args: { children: manyItems, direction: 'row', wrap: true },
  decorators: [NarrowCanvas],
  play: async ({ canvas }) => {
    const first = canvas.getByText('Plan').getBoundingClientRect()
    const last = canvas.getByText('Release').getBoundingClientRect()
    await expect(last.top).toBeGreaterThanOrEqual(first.bottom)
  },
})

export const RendersAsTheElementYouPass = meta.story({
  args: { children: listItems, render: <ul aria-label="Steps" /> },
  play: async ({ canvas }) => {
    const list = canvas.getByRole('list', { name: 'Steps' })
    const [first, second] = within(list).getAllByRole('listitem')
    await expect(second?.getBoundingClientRect().top).toBeGreaterThan(
      first?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY,
    )
  },
})
