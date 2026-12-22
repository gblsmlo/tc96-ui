import { Empty } from '@tc96/primitives/empty'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  EmptyCanvas,
  EmptyParts,
  emptyArgs,
  NamedMedia,
  TileComparison,
} from './empty-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Empty/Behaviors',
  component: Empty,
  tags: ['!autodocs'],
  decorators: [EmptyCanvas],
  args: emptyArgs,
})

export const AddsNoHeadingOrLandmark = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No items yet')).toBeVisible()
    for (const role of ['status', 'alert', 'region', 'group'])
      await expect(canvas.queryByRole(role)).toBeNull()
    await expect(canvas.queryByRole('heading')).toBeNull()
  },
})

export const LeavesItsActionReachableByTab = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Add item' })).toHaveFocus()
  },
})

export const AnnouncesNamedMediaOnce = meta.story({
  render: () => <NamedMedia />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByRole('img', { name: 'Empty tray' }),
    ).toHaveLength(1)
  },
})

export const MakesRoomForTheIconTile = meta.story({
  render: () => <TileComparison />,
  play: async ({ canvas }) => {
    const [bare, tile, large] = ['Bare', 'Tile', 'Large tile'].map((title) => {
      const icon = canvas
        .getByRole('img', { name: `${title} icon` })
        .getBoundingClientRect()
      const heading = canvas.getByText(title).getBoundingClientRect()
      return heading.top - (icon.top + icon.height / 2)
    })
    await expect(tile).toBeGreaterThan(bare ?? Number.POSITIVE_INFINITY)
    await expect(large).toBeGreaterThan(tile ?? Number.POSITIVE_INFINITY)
  },
})

export const SpacesItsPartsApart = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const icon = canvasElement.querySelector('svg')?.getBoundingClientRect()
    const title = canvas.getByText('No items yet').getBoundingClientRect()
    const description = canvas
      .getByText('Items you add show up here.')
      .getBoundingClientRect()
    const action = canvas
      .getByRole('button', { name: 'Add item' })
      .getBoundingClientRect()
    await expect(Math.round(title.top - (icon?.bottom ?? 0))).toBe(24)
    await expect(Math.round(description.top - title.bottom)).toBe(4)
    await expect(Math.round(action.top - description.bottom)).toBe(24)
  },
})

export const AddsNoSpaceAboveADescriptionWithoutATitle = meta.story({
  args: { children: <EmptyParts title="" /> },
  play: async ({ canvas, canvasElement }) => {
    const icon = canvasElement.querySelector('svg')?.getBoundingClientRect()
    const description = canvas
      .getByText('Items you add show up here.')
      .getBoundingClientRect()
    await expect(Math.round(description.top - (icon?.bottom ?? 0))).toBe(24)
  },
})

export const HoldsItsTextToACenteredColumn = meta.story({
  args: {
    'aria-label': 'Items',
    children: (
      <EmptyParts description="Items you add show up here, sorted by the date they were added, with the newest first and the archived ones left out." />
    ),
    role: 'group',
  },
  play: async ({ canvas }) => {
    const empty = canvas
      .getByRole('group', { name: 'Items' })
      .getBoundingClientRect()
    const description = canvas
      .getByText(/sorted by the date/)
      .getBoundingClientRect()
    await expect(description.width).toBeLessThanOrEqual(384)
    await expect(Math.round(description.left - empty.left)).toBe(
      Math.round(empty.right - description.right),
    )
  },
})

export const FillsItsFlexContainer = meta.story({
  args: { 'aria-label': 'Items', role: 'group' },
  render: (args) => (
    <div aria-label="Panel" className="flex h-64 w-full" role="group">
      <Empty {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const panel = canvas
      .getByRole('group', { name: 'Panel' })
      .getBoundingClientRect()
    const empty = canvas
      .getByRole('group', { name: 'Items' })
      .getBoundingClientRect()
    await expect(empty.width).toBe(panel.width)
  },
})
