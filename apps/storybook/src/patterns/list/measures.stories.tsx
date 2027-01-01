import { List } from '@tc96/patterns'
import { Checkbox } from '@tc96/primitives/checkbox'
import { Radio, RadioGroup } from '@tc96/primitives/radio-group'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ListCanvas, listControls, reports } from './list-fixtures.tsx'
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

const expectOneFrame = async (group: Element) => {
  const rows = [...group.querySelectorAll('[data-slot="list"]')]
  const radius = getComputedStyle(rows[0] as Element).borderTopLeftRadius

  await expect(rows).toHaveLength(reports.length)
  await expect(Number.parseFloat(radius)).toBeGreaterThan(0)
  for (const [index, row] of rows.entries()) {
    const first = index === 0
    const last = index === rows.length - 1
    const previous = rows[index - 1]

    if (previous) await expect(box(row).top).toBeCloseTo(box(previous).bottom)
    await expect(row).toHaveStyle({
      borderBottomLeftRadius: last ? radius : '0px',
      borderBottomRightRadius: last ? radius : '0px',
      borderBottomWidth: '1px',
      borderLeftWidth: '1px',
      borderRightWidth: '1px',
      borderTopLeftRadius: first ? radius : '0px',
      borderTopRightRadius: first ? radius : '0px',
      borderTopWidth: first ? '1px' : '0px',
    })
  }
}

export const GroupedItemsShareOneFrame = meta.story({
  args: { actions: undefined, variant: 'grouped' },
  play: async ({ canvas }) => {
    await expectOneFrame(canvas.getByRole('list', { name: 'Reports' }))
  },
  render: (args) => (
    <ul aria-label="Reports">
      {reports.map(({ title }) => (
        <List {...args} key={title} render={<li />} title={title} />
      ))}
    </ul>
  ),
})

export const GroupedChoicesShareOneFrame = meta.story({
  args: { variant: 'grouped' },
  play: async ({ canvas }) => {
    await expectOneFrame(canvas.getByRole('radiogroup', { name: 'Reports' }))
  },
  render: (args) => (
    <RadioGroup
      aria-label="Reports"
      className="gap-0"
      defaultValue="Sales forecast"
    >
      {reports.map(({ title }) => (
        <List
          {...args}
          actions={<Radio value={title} />}
          key={title}
          render={(props) => (
            // oxlint-disable-next-line jsx-a11y/label-has-associated-control -- the Radio in actions is the control
            <label {...props} />
          )}
          title={title}
        />
      ))}
    </RadioGroup>
  ),
})
