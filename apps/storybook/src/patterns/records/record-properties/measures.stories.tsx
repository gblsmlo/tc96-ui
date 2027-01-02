import { RecordProperties } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  recordPropertiesArgs,
  RecordPropertiesCanvas,
} from './fixtures/task-properties.tsx'

const meta = preview.meta({
  args: recordPropertiesArgs,
  component: RecordProperties,
  decorators: [RecordPropertiesCanvas],
  parameters: { layout: 'centered' },
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/RecordProperties/Measures',
})

export const LabelColumnFitsItsLongestLabel = meta.story({
  play: async ({ canvasElement }) => {
    const columns = new Map<number, { label: number; value: number }>()
    for (const row of canvasElement.querySelectorAll(
      '[data-slot=record-group-row]',
    )) {
      const label = row.querySelector('[data-slot=record-group-row-label]')
      const value = row.querySelector('[data-slot=record-group-row-value]')
      if (!label?.lastElementChild || !value)
        throw new Error('row without label or value')
      const box = label.getBoundingClientRect()
      const text = label.lastElementChild.getBoundingClientRect()
      const left = Math.round(box.left)
      await expect(Math.round(box.width)).toBeLessThanOrEqual(144)
      const column = columns.get(left)
      columns.set(left, {
        label: Math.max(column?.label ?? 0, text.right),
        value: value.getBoundingClientRect().left,
      })
    }
    await expect(columns.size).toBe(2)
    for (const { label, value } of columns.values()) {
      await expect(Math.round(value - label)).toBe(16)
    }
  },
})
