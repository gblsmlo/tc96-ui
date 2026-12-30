import { List } from '@tc96/patterns'
import { Checkbox } from '@tc96/primitives/checkbox'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ListCanvas, listControls } from './list-fixtures.tsx'
import { listArgs } from './list-harness.tsx'

const meta = preview.meta({
  args: listArgs,
  component: List,
  decorators: [ListCanvas],
  parameters: { controls: listControls },
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/List/Measures',
})

const box = (element: Element) => element.getBoundingClientRect()

export const LongTitleIsCutBeforeTheActions = meta.story({
  args: {
    title:
      'Quarterly report for the board meeting with every regional appendix',
  },
  play: async ({ canvas, canvasElement }) => {
    const row = canvasElement.querySelector('[data-slot="list"]') as Element
    const title = canvas.getByText(/^Quarterly report for/)
    const download = canvas.getByRole('button', { name: /^Download/ })

    await expect(title.scrollWidth).toBeGreaterThan(title.clientWidth)
    await expect(box(title).right).toBeLessThanOrEqual(box(download).left)
    await expect(box(download).width).toBe(box(download).height)
    await expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth)
  },
})

export const LongDescriptionStopsAtTwoLines = meta.story({
  args: {
    description:
      'Updated 2 hours ago by Anna, who added the regional appendix, the new revenue chart and the notes from the finance review',
  },
  play: async ({ canvas }) => {
    const description = canvas.getByText(/^Updated 2 hours ago/)
    const lineHeight = Number.parseFloat(
      getComputedStyle(description).lineHeight,
    )

    await expect(description.scrollHeight).toBeGreaterThan(
      description.clientHeight,
    )
    await expect(description.clientHeight).toBeCloseTo(lineHeight * 2, 0)
  },
})

export const ButtonRowKeepsTheWidthAndTheTextAtTheStart = meta.story({
  args: {
    actions: undefined,
    render: (props) => <button {...props} type="button" />,
  },
  play: async ({ canvas }) => {
    const row = canvas.getByRole('button', { name: /^Quarterly report/ })
    const text = document.createRange()
    text.selectNodeContents(canvas.getByText('Quarterly report'))

    await expect(box(row).width).toBe(box(row.parentElement as Element).width)
    await expect(text.getBoundingClientRect().left).toBeLessThan(
      box(row).left + box(row).width / 4,
    )
  },
})

export const LeadingControlSitsBeforeTheIcon = meta.story({
  args: { leading: <Checkbox aria-label="Select Quarterly report" /> },
  play: async ({ canvas, canvasElement }) => {
    const icon = canvasElement.querySelector('[data-slot="icon-frame"]')

    await expect(box(canvas.getByRole('checkbox')).right).toBeLessThan(
      box(icon as Element).left,
    )
  },
})
