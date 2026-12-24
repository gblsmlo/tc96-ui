import { Container } from '@tc96/primitives/container'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ContainerCanvas,
  ContainerSizeColumn,
  containerArgs,
} from './container-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Container/Behaviors',
  component: Container,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  decorators: [ContainerCanvas],
  args: containerArgs,
})

export const CentersItsContent = meta.story({
  args: { size: 'sm' },
  render: (args) => (
    <div aria-label="Page" className="w-400" role="group">
      <Container {...args} aria-label="Section" role="group" />
    </div>
  ),
  play: async ({ canvas }) => {
    const page = canvas
      .getByRole('group', { name: 'Page' })
      .getBoundingClientRect()
    const section = canvas
      .getByRole('group', { name: 'Section' })
      .getBoundingClientRect()
    await expect(section.width).toBeLessThan(page.width)
    await expect(section.left - page.left).toBe(page.right - section.right)
  },
})

export const GrowsWiderWithEachSize = meta.story({
  render: (args) => <ContainerSizeColumn {...args} />,
  play: async ({ canvas }) => {
    const [page, ...widths] = [
      'Page',
      'Small',
      'Medium',
      'Default',
      'Extra large',
      'Double extra large',
      'Full',
    ].map(
      (name) =>
        canvas.getByRole('group', { name }).getBoundingClientRect().width,
    )
    await expect(widths.at(-1)).toBe(page)
    await expect(widths).toEqual([...new Set(widths)].sort((a, b) => a - b))
  },
})

export const PadsItsContent = meta.story({
  args: { 'aria-label': 'Section', role: 'group' },
  play: async ({ canvas }) => {
    const section = canvas
      .getByRole('group', { name: 'Section' })
      .getBoundingClientRect()
    const content = canvas.getByText('Project overview').getBoundingClientRect()
    await expect(content.right).toBeLessThan(section.right)
    await expect(content.left).toBeGreaterThan(section.left)
  },
})

export const KeepsItsContentFlushWithoutPadding = meta.story({
  args: { 'aria-label': 'Section', padded: false, role: 'group' },
  play: async ({ canvas }) => {
    const section = canvas
      .getByRole('group', { name: 'Section' })
      .getBoundingClientRect()
    const content = canvas.getByText('Project overview').getBoundingClientRect()
    await expect(content.right).toBe(section.right)
    await expect(content.left).toBe(section.left)
  },
})
