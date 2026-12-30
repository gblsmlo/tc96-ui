import { ActivityFeed } from '@tc96/patterns'
import { expect, fn } from 'storybook/test'
import {
  ActivityCanvas,
  brands,
  entries,
  longDetail,
  NarrowActivityCanvas,
  now,
  people,
  schema,
  timeZone,
} from './activity-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: {
    brands,
    entries,
    locale: 'pt-BR',
    now,
    onValueChange: fn(),
    people,
    schema,
    timeZone,
  },
  component: ActivityFeed,
  decorators: [ActivityCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Activity/Measures',
})

const boxOf = (node: Element) => node.getBoundingClientRect()

const partOf = (row: Element, part: string) => {
  const node = row.querySelector(`[data-slot="activity-item-${part}"]`)
  if (!node) throw new Error(`The row has no ${part}`)
  return node
}

export const EveryRowStartsAtTheSameLeadingTrack = meta.story({
  play: async ({ canvas }) => {
    const rows = canvas.getAllByRole('listitem')
    await expect(rows).toHaveLength(entries.length)
    for (const row of rows) {
      const leading = boxOf(partOf(row, 'leading'))
      await expect(leading.width).toBe(24)
      await expect(leading.height).toBe(32)
      await expect(
        Math.round(boxOf(partOf(row, 'content')).left - leading.right),
      ).toBe(12)
    }
  },
})

export const LongDetailIsCutAndKeepsTheFullText = meta.story({
  args: { entries: entries.slice(1, 2) },
  decorators: [NarrowActivityCanvas],
  play: async ({ canvas }) => {
    const detail = canvas.getByTitle(longDetail)
    await expect(detail).toBeVisible()
    await expect(detail.scrollWidth).toBeGreaterThan(detail.clientWidth)
  },
})
