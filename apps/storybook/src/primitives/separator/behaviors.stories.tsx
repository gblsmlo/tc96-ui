import { Separator } from '@tc96/primitives/separator'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { SeparatorBetween } from './separator-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Separator/Behaviors',
  component: Separator,
  tags: ['!autodocs'],
  render: (args) => <SeparatorBetween {...args} />,
})

export const FillsTheWidthOfItsContainer = meta.story({
  play: async ({ canvas }) => {
    const separator = canvas.getByRole('separator')
    await expect(separator).toHaveAttribute('aria-orientation', 'horizontal')
    const line = separator.getBoundingClientRect()
    const container = canvas
      .getByRole('group', { name: 'Project summary' })
      .getBoundingClientRect()
    await expect(line.height).toBeGreaterThan(0)
    await expect(line.width).toBe(container.width)
  },
})

export const StretchesToTheHeightOfItsRow = meta.story({
  args: { orientation: 'vertical' },
  play: async ({ canvas }) => {
    const separator = canvas.getByRole('separator')
    await expect(separator).toHaveAttribute('aria-orientation', 'vertical')
    const line = separator.getBoundingClientRect()
    const row = canvas
      .getByRole('group', { name: 'Project summary' })
      .getBoundingClientRect()
    await expect(line.width).toBeLessThan(line.height)
    await expect(line.height).toBe(row.height)
  },
})

export const TakesItsHeightFromAClass = meta.story({
  args: { className: 'h-4', orientation: 'vertical' },
  play: async ({ canvas }) => {
    const line = canvas.getByRole('separator').getBoundingClientRect()
    const row = canvas
      .getByRole('group', { name: 'Project summary' })
      .getBoundingClientRect()
    await expect(line.height).toBeLessThan(row.height)
    await expect(line.top - row.top).toBe(row.bottom - line.bottom)
  },
})
