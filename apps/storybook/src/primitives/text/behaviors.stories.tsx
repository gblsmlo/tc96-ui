import { Text, textSizes } from '@tc96/primitives/text'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  leadingValues,
  paragraph,
  TextCanvas,
  TextLeadingColumn,
  TextSizeColumn,
  textArgs,
} from './text-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Text/Behaviors',
  component: Text,
  tags: ['!autodocs'],
  args: textArgs,
})

export const RendersAsTheElementYouPass = meta.story({
  args: { render: <h2 /> },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', {
        level: 2,
        name: 'Quarterly revenue report',
      }),
    ).toBeVisible()
  },
})

export const GrowsWithEachSize = meta.story({
  render: (args) => <TextSizeColumn {...args} />,
  play: async ({ canvas }) => {
    const widths = textSizes.map(
      (size) => canvas.getByTestId(size).getBoundingClientRect().width,
    )
    await expect(widths).toEqual([...new Set(widths)].sort((a, b) => a - b))
  },
})

export const SpacesItsLinesByLeadingAtAnySize = meta.story({
  args: { size: 'xl' },
  render: (args) => <TextLeadingColumn {...args} />,
  play: async ({ canvas }) => {
    const heights = leadingValues.map(
      (leading) => canvas.getByTestId(leading).getBoundingClientRect().height,
    )
    await expect(heights).toEqual([...new Set(heights)].sort((a, b) => a - b))
  },
})

export const CutsALongLineShort = meta.story({
  args: { children: paragraph, render: <p />, truncate: true },
  decorators: [TextCanvas],
  play: async ({ canvas }) => {
    const text = canvas.getByText(paragraph)
    await expect(text.scrollWidth).toBeGreaterThan(text.clientWidth)
  },
})

export const LetsAClassOverrideItsSize = meta.story({
  args: { className: 'text-sm', size: 'xl' },
  render: (args) => (
    <div className="flex flex-col gap-2">
      <Text {...args} />
      <Text size="xl">Quarterly cost report</Text>
    </div>
  ),
  play: async ({ canvas }) => {
    const overridden = canvas
      .getByText('Quarterly revenue report')
      .getBoundingClientRect()
    const extraLarge = canvas
      .getByText('Quarterly cost report')
      .getBoundingClientRect()
    await expect(overridden.height).toBeLessThan(extraLarge.height)
  },
})
